import { useState } from '#app'

export const useLoginModal = () => useState<boolean>('loginModal', () => false)