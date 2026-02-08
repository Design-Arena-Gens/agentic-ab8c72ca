'use server';

import { revalidatePath } from 'next/cache';
import { addDays, addMinutes, isAfter } from 'date-fns';
import { randomUUID } from 'crypto';
import { ideaToVideo, nextIdeaStatus } from '@/lib/automation';
import { readState, writeState } from '@/lib/data';

function normalizeKeywords(input: string) {
  return input
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function findNextUploadSlot(state: Awaited<ReturnType<typeof readState>>) {
  const events = state.automation.contentCalendar.upcomingEvents
    .filter((event) => event.type.toLowerCase() === 'upload')
    .sort((a, b) => new Date(a.scheduledFor).getTime() - new Date(b.scheduledFor).getTime());

  if (events.length > 0) {
    return events[0].scheduledFor;
  }

  const latestVideo = state.videos
    .map((video) => new Date(video.distribution.publishDate))
    .sort((a, b) => b.getTime() - a.getTime())[0];

  const base = latestVideo && isAfter(latestVideo, new Date())
    ? latestVideo
    : new Date();

  return addDays(base, 2).toISOString();
}

export async function addIdea(formData: FormData) {
  const title = formData.get('title')?.toString() ?? '';
  const description = formData.get('description')?.toString() ?? '';
  const keywords = formData.get('keywords')?.toString() ?? '';

  if (!title.trim()) {
    return;
  }

  const state = await readState();
  state.ideas.unshift({
    id: `idea-${randomUUID()}`,
    title: title.trim(),
    description: description.trim(),
    keywords: normalizeKeywords(keywords),
    status: 'new',
    valueScore: Math.floor(60 + Math.random() * 30),
    createdAt: new Date().toISOString(),
  });

  await writeState(state);
  revalidatePath('/');
  revalidatePath('/ideas');
}

export async function advanceIdea(formData: FormData) {
  const ideaId = formData.get('ideaId')?.toString();
  if (!ideaId) return;

  const state = await readState();
  const idea = state.ideas.find((item) => item.id === ideaId);
  if (!idea) return;

  idea.status = nextIdeaStatus(idea.status);
  await writeState(state);
  revalidatePath('/');
  revalidatePath('/ideas');
}

export async function spinUpVideo(formData: FormData) {
  const ideaId = formData.get('ideaId')?.toString();
  if (!ideaId) return;

  const state = await readState();
  const idea = state.ideas.find((item) => item.id === ideaId);
  if (!idea) return;

  const existing = state.videos.find((video) => video.ideaId === ideaId);
  if (existing) {
    return;
  }

  const publishDate = findNextUploadSlot(state);
  const video = ideaToVideo(idea, publishDate);
  state.videos.unshift(video);
  idea.status = 'in-production';

  await writeState(state);
  revalidatePath('/');
  revalidatePath('/ideas');
  revalidatePath('/production');
}

export async function toggleChecklist(formData: FormData) {
  const videoId = formData.get('videoId')?.toString();
  const index = Number(formData.get('index'));
  if (!videoId || Number.isNaN(index)) {
    return;
  }

  const state = await readState();
  const video = state.videos.find((item) => item.id === videoId);
  if (!video) return;

  const checklist = video.distribution.checklist[index];
  if (!checklist) return;

  checklist.completed = !checklist.completed;
  await writeState(state);
  revalidatePath('/');
  revalidatePath('/production');
}

export async function rescheduleVideo(formData: FormData) {
  const videoId = formData.get('videoId')?.toString();
  const publishDate = formData.get('publishDate')?.toString();
  const visibility = formData.get('visibility')?.toString() as
    | 'public'
    | 'private'
    | 'unlisted'
    | undefined;

  if (!videoId || !publishDate || !visibility) {
    return;
  }

  const state = await readState();
  const video = state.videos.find((item) => item.id === videoId);
  if (!video) return;

  video.distribution.publishDate = new Date(publishDate).toISOString();
  video.distribution.status = 'scheduled';

  const youtubePlatform = video.distribution.platforms.find(
    (platform) => platform.name.toLowerCase() === 'youtube',
  );
  if (youtubePlatform) {
    youtubePlatform.visibility = visibility;
    youtubePlatform.status = 'scheduled';
  }

  await writeState(state);
  revalidatePath('/');
  revalidatePath('/automation');
  revalidatePath('/production');
}

export async function markAssetReady(formData: FormData) {
  const videoId = formData.get('videoId')?.toString();
  const asset = formData.get('asset')?.toString() as
    | 'voiceover'
    | 'broll'
    | 'caption'
    | undefined;

  if (!videoId || !asset) {
    return;
  }

  const state = await readState();
  const video = state.videos.find((item) => item.id === videoId);
  if (!video) return;

  if (asset === 'voiceover') {
    video.production.assetStatus.voiceover = 'generated';
  }
  if (asset === 'broll') {
    video.production.assetStatus.broll = 'complete';
  }
  if (asset === 'caption') {
    video.production.assetStatus.caption = 'complete';
  }

  const allComplete = Object.values(video.production.assetStatus).every(
    (status) => status === 'generated' || status === 'complete',
  );
  if (allComplete) {
    video.production.status = 'complete';
    video.distribution.status = 'uploaded';
    video.distribution.publishDate = addMinutes(
      new Date(),
      state.automation.youtube.publishDelayMinutes,
    ).toISOString();
  }

  await writeState(state);
  revalidatePath('/');
  revalidatePath('/production');
}

export async function updateAutomationConfig(formData: FormData) {
  const tags = formData.get('defaultTags')?.toString() ?? '';
  const visibility = formData.get('defaultVisibility')?.toString() as
    | 'public'
    | 'unlisted'
    | 'private'
    | undefined;
  const publishDelay = Number(formData.get('publishDelayMinutes'));
  const uploadTime = formData.get('uploadTime')?.toString();
  const uploadDays = formData.getAll('uploadDays').map((value) => value.toString());

  if (!visibility || !uploadTime || Number.isNaN(publishDelay)) {
    return;
  }

  const state = await readState();
  state.automation.youtube.defaultTags = normalizeKeywords(tags);
  state.automation.youtube.defaultVisibility = visibility;
  state.automation.youtube.publishDelayMinutes = publishDelay;
  state.automation.youtube.uploadWindow.time = uploadTime;
  if (uploadDays.length > 0) {
    state.automation.youtube.uploadWindow.days = uploadDays;
  }

  await writeState(state);
  revalidatePath('/automation');
  revalidatePath('/production');
}

export async function updateChannelProfile(formData: FormData) {
  const tagline = formData.get('tagline')?.toString() ?? '';
  const targetAudience = formData.get('targetAudience')?.toString() ?? '';
  const category = formData.get('category')?.toString() ?? '';
  const subscriberTarget = Number(formData.get('subscriberTarget'));
  const revenueTarget = Number(formData.get('monthlyRevenueTarget'));
  const cadence = Number(formData.get('uploadCadencePerWeek'));

  const state = await readState();
  state.channel.tagline = tagline;
  state.channel.targetAudience = targetAudience;
  state.channel.category = category;
  if (!Number.isNaN(subscriberTarget)) {
    state.channel.goals.subscriberTarget = subscriberTarget;
  }
  if (!Number.isNaN(revenueTarget)) {
    state.channel.goals.monthlyRevenueTarget = revenueTarget;
  }
  if (!Number.isNaN(cadence)) {
    state.channel.goals.uploadCadencePerWeek = cadence;
  }

  await writeState(state);
  revalidatePath('/settings');
  revalidatePath('/');
}
