<template>
  <div class="container">
    <div class="header-block">
      <h3>Учетные записи</h3>
      <DxButton text="+" type="default" styling-mode="contained" @click="store.addProfile" />
    </div>
    <div class="form-container">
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
          <DxTextBox v-model:value="profile.mark" placeholder="Метки" />

          <DxSelectBox
            v-model:value="profile.type"
            :data-source="typeOptions"
            value-expr="id"
            display-expr="label"
            placeholder="Тип записи"
          />
        </div>

        <div class="second-cell">
          <DxTextBox
            v-model:value="profile.login"
            placeholder="Логин"
            :class="{ full: profile.type === 'LDAP' }"
          />

          <DxTextBox
            v-if="profile.type !== 'LDAP'"
            v-model:value="profile.password"
            :mode="profile.showPassword ? 'text' : 'password'"
            placeholder="Пароль"
            :buttons="passwordButtons(profile)"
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
import { computed } from 'vue'

const store = usePassMenagerStore()

const typeOptions = [
  { id: 'Локальная', label: 'Локальная' },
  { id: 'LDAP', label: 'LDAP' },
]

const profiles = computed(() => store.profiles)

const passwordButtons = (profile: any) => [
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
