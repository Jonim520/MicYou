<template>
<template>
  <view class="ranking-container" :<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug'<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty"><template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { '<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index ===<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index +<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.st<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view><template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts"><template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initial<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key:<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label:<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行'<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData =<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (new<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪',<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
    { _id: '4', nickname:<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
    { _id: '4', nickname: '阿强', avatar: '🧔', streak: 18, checkins: 1<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
    { _id: '4', nickname: '阿强', avatar: '🧔', streak: 18, checkins: 180, isMe: false },
    { _id: '5', nickname:<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
    { _id: '4', nickname: '阿强', avatar: '🧔', streak: 18, checkins: 180, isMe: false },
    { _id: '5', nickname: '我', avatar: '👤', streak: 15, checkins: 15<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
    { _id: '4', nickname: '阿强', avatar: '🧔', streak: 18, checkins: 180, isMe: false },
    { _id: '5', nickname: '我', avatar: '👤', streak: 15, checkins: 150, isMe: true },
    { _<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
    { _id: '4', nickname: '阿强', avatar: '🧔', streak: 18, checkins: 180, isMe: false },
    { _id: '5', nickname: '我', avatar: '👤', streak: 15, checkins: 150, isMe: true },
    { _id: '6', nickname: '小李', avatar: '👨‍💼', streak: 12, checkins: 12<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
    { _id: '4', nickname: '阿强', avatar: '🧔', streak: 18, checkins: 180, isMe: false },
    { _id: '5', nickname: '我', avatar: '👤', streak: 15, checkins: 150, isMe: true },
    { _id: '6', nickname: '小李', avatar: '👨‍💼', streak: 12, checkins: 120, isMe: false },
    { _<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
    { _id: '4', nickname: '阿强', avatar: '🧔', streak: 18, checkins: 180, isMe: false },
    { _id: '5', nickname: '我', avatar: '👤', streak: 15, checkins: 150, isMe: true },
    { _id: '6', nickname: '小李', avatar: '👨‍💼', streak: 12, checkins: 120, isMe: false },
    { _id: '7', nickname: '老王', avatar: '👴', streak: 10<template>
  <view class="ranking-container" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="ranking-tabs">
      <view
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab-item', { 'active': activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        <text>{{ $t(`ranking.${tab.key}`) }}</text>
      </view>
    </view>
    
    <view class="ranking-list">
      <view v-if="loading" class="loading">
        <text>{{ $t('common.loading') }}</text>
      </view>
      <view v-else-if="rankingData.length === 0" class="empty">
        <text>{{ $t('ranking.noData') }}</text>
      </view>
      <view
        v-for="(user, index) in rankingData"
        :key="user._id"
        :class="['ranking-item', { 'top-three': index < 3, 'me': user.isMe }]"
      >
        <view class="rank-badge" :class="`rank-${index + 1}`">
          <text v-if="index === 0">🥇</text>
          <text v-else-if="index === 1">🥈</text>
          <text v-else-if="index === 2">🥉</text>
          <text v-else>{{ index + 1 }}</text>
        </view>
        <view class="user-info">
          <view class="avatar">
            <text>{{ user.avatar || '👤' }}</text>
          </view>
          <view class="user-detail">
            <text class="user-name">{{ user.nickname }}<text v-if="user.isMe" class="me-tag">{{ $t('ranking.you') }}</text></text>
            <text class="user-streak">{{ $t('ranking.streak') }} {{ user.streak }} {{ $t('home.days') }}</text>
          </view>
        </view>
        <view class="user-stats">
          <text class="checkin-count">{{ user.checkins }}</text>
          <text class="count-label">{{ $t('ranking.checkins') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  initialData?: any[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const tabs = [
  { key: 'daily', label: '今日排行' },
  { key: 'weekly', label: '周排行' },
  { key: 'monthly', label: '月排行' },
  { key: 'allTime', label: '总排行' }
]

const activeTab = ref('daily')
const loading = ref(false)
const rankingData = ref<any[]>(props.initialData || [])

watch(activeTab, async (newTab) => {
  loading.value = true
  await fetchRanking(newTab)
  loading.value = false
})

async function fetchRanking(type: string) {
  rankingData.value = [
    { _id: '1', nickname: '小明', avatar: '👦', streak: 30, checkins: 280, isMe: false },
    { _id: '2', nickname: '小红', avatar: '👧', streak: 25, checkins: 250, isMe: false },
    { _id: '3', nickname: '大壮', avatar: '💪', streak: 20, checkins: 200, isMe: false },
    { _id: '4', nickname: '阿强', avatar: '🧔', streak: 18, checkins: 180, isMe: false },
    { _id: '5', nickname: '我', avatar: '👤', streak: 15, checkins: 150, isMe: true },
    { _id: '6', nickname: '小李', avatar: '👨‍💼', streak: 12, checkins: 120, isMe: false },
    { _id: '7', nickname: '老王', avatar: '👴', streak: 10, checkins: 100, isMe: false },
    { _id: