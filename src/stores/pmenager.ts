import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Profile } from '@/types/index'

export const usePassMenagerStore = defineStore('PassMenager', () => {
  const profiles = ref<Profile[]>([])

  async function createProfile(profile: Profile): Promise<void> {
    try {
      await fetch('http://localhost:3000/accounts/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })
    } catch (error) {
      console.error('Error creating profile:', error)
    }
  }

  async function updateProfile(profile: Profile): Promise<void> {
    try {
      await fetch(`http://localhost:3000/accounts/${profile.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })
    } catch (error) {
      console.error('Error updating profile:', error)
    }
  }

  async function deleteProfile(profileId: string): Promise<void> {
    profiles.value = profiles.value.filter((p) => p.id !== profileId)

    try {
      await fetch(`http://localhost:3000/accounts/${profileId}`, {
        method: 'DELETE',
      })
    } catch (error) {
      console.error('Error deleting profile:', error)
    }
  }

  async function loadProfilesData(): Promise<void> {
    try {
      const response = await fetch('http://localhost:3000/accounts')
      profiles.value = await response.json()
    } catch (error) {
      console.error('Error fetching profiles:', error)
    }
  }

  function addProfile(): void {
    const item: Profile = {
      id: Date.now().toString(),
      mark: '',
      type: 'Локальная',
      login: '',
      password: null,
      showPassword: false,
    }

    profiles.value.push(item)
    createProfile(item)
  }

  return {
    profiles,
    loadProfilesData,
    createProfile,
    updateProfile,
    deleteProfile,
    addProfile,
  }
})
