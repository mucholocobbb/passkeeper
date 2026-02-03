<template>
  <div class="container">
    <div class="header-block">
      <h3>Учетные записи</h3>
      <DxButton text="+" type="default" styling-mode="contained" @click="store.addProfile" />
    </div>
    <div v-if="profiles.length" class="form-container">
      <div class="profile-card">
        <div class="first-cell">
          <p>Метки</p>
          <p>Тип записи</p>
        </div>
        <div class="second-cell">
          <p>Логин</p>
          <p>Пароль</p>
        </div>
      </div>
    </div>
    <div v-if="profiles.length" class="form-container">
      <div v-for="profile in profiles" :key="profile.id" class="profile-card">
        <div class="first-cell">
          <DxTextBox
            v-model:value="profile.mark"
            placeholder="Метки"
            @focus-out="validateForm(profile)"
          />

          <DxSelectBox
            v-model:value="profile.type"
            :data-source="typeOptions"
            value-expr="id"
            display-expr="label"
            placeholder="Тип записи"
            @value-changed="validateForm(profile)"
          />
        </div>

        <div class="second-cell">
          <DxTextBox
            v-model:value="profile.login"
            placeholder="Логин"
            :class="{ full: profile.type === 'LDAP' }"
            :max-length="100"
            :key="`password-${profile.id}`"
            :validation-status="getProfileErrors(profile.id).login ? 'invalid' : 'valid'"
            :validation-error="getProfileErrors(profile.id).login"
            @focus-out="validateForm(profile)"
          />

          <DxTextBox
            v-if="profile.type !== 'LDAP'"
            v-model:value="profile.password"
            :mode="profile.showPassword ? 'text' : 'password'"
            placeholder="Пароль"
            :buttons="passwordButtons(profile)"
            :max-length="100"
            :key="`password-${profile.id}`"
            :validation-status="getProfileErrors(profile.id).password ? 'invalid' : 'valid'"
            :validation-error="getProfileErrors(profile.id).password"
            @focus-out="validateForm(profile)"
          />
        </div>
        <div class="third-cell">
          <DxButton
            icon="trash"
            styling-mode="text"
            type="danger"
            hint="Удалить"
            @click="store.deleteProfile(profile.id)"
          />
        </div>
      </div>
    </div>
    <div v-else class="empty-warning">
      <p>Нет учетных записей</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { DxTextBox } from 'devextreme-vue/text-box'
import { DxSelectBox } from 'devextreme-vue/select-box'
import { DxButton } from 'devextreme-vue/button'
import { usePassMenagerStore } from '@/stores/pmenager'
import { computed, onMounted, reactive } from 'vue'
import type { Profile } from '@/types'

const store = usePassMenagerStore()

const errors = reactive({})

const typeOptions = [
  { id: 'Локальная', label: 'Локальная' },
  { id: 'LDAP', label: 'LDAP' },
]

const profiles = computed<Profile[]>(() => {
  return [...store.profiles].map((profile) => {
    return {
      ...profile,
      mark: Array.isArray(profile.mark) ? profile.mark.join(';') : profile.mark,
    }
  })
})

const passwordButtons = (profile: Profile) => [
  {
    name: 'togglePassword',
    location: 'after',
    options: {
      icon: profile.showPassword ? 'eyeclose' : 'eyeopen',
      stylingMode: 'text',
      onClick: () => {
        profile.showPassword = !profile.showPassword
      },
    },
  },
]

function getProfileErrors(id: string) {
  if (!errors[id]) {
    errors[id] = {
      login: null,
      password: null,
    }
  }
  return errors[id]
}

function validateForm(profile: Profile) {
  const profileErrors = getProfileErrors(profile.id)
  let isValid = true

  if (!profile.login || !profile.login.trim()) {
    profileErrors.login = { message: 'Логин обязателен' }
    isValid = false
  } else {
    profileErrors.login = null
  }

  if (profile.type !== 'LDAP') {
    if (!profile.password || !profile.password.trim()) {
      profileErrors.password = { message: 'Пароль обязателен' }
      isValid = false
    } else {
      profileErrors.password = null
    }
  } else {
    profileErrors.password = null
  }

  if (isValid) {
    saveProfile(profile)
  }
}

function saveProfile(profile: Profile) {
  if (profile.mark) {
    profile.mark = profile.mark.replace(/\s+/g, '').split(';')
  }
  store.updateProfile(profile)
}

onMounted(() => {
  store.loadProfilesData()
})
</script>

<style scoped>
.container {
  width: 90%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
}
.header-block {
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
}
.profile-card {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 16px;
}

.second-cell,
.first-cell {
  display: flex;
  gap: 12px;
  flex: 0 0 45%;
}

.third-cell {
  flex: 1 1 auto;
}

.full {
  width: 100%;
}

.profile-card p {
  width: 45%;
  color: darkgrey;
  font-size: smaller;
}
</style>
