export interface MarkItem {
  text: string
}

export type ProfileType = 'Локальная' | 'LDAP'

export interface Profile {
  id: string
  mark: MarkItem[] | string // в UI может быть строка, в API — массив
  type: ProfileType
  login: string
  password: string | null
  showPassword: boolean
}
