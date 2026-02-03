import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const usePassMenagerStore = defineStore('PassMenager', () => {
  const profiles = ref([
    {
      id: '1',
      mark: 'XXX',
      type: 'Локальная',
      login: 'egor',
      password: 'pass',
      showPassword: false,
    },
    {
      id: '2',
      mark: 'PUSS',
      type: 'LDAP',
      login: 'testing',
      password: null,
      showPassword: false,
    },
    {
      id: '3',
      mark: 'FUSS',
      type: 'Локальная',
      login: 'ergo',
      password: 'ergo',
      showPassword: false,
    },
  ])

  async function deleteProfile(profileId: any) {
    profiles.value = profiles.value.filter((profile: any) => profile.id !== profileId)
  }

  function addProfile() {
    const item = profiles.value.push({
      id: Date.now().toString(),
      mark: '',
      type: 'Локальная',
      login: '',
      password: this.type === 'Локальная' ? '' : null,
      showPassword: false,
    })
  }

  return { addProfile, deleteProfile, profiles }
})
