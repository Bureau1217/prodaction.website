import { defineHandler } from 'nitro/h3'
import { createFormToken } from '../../utils/form-guard'

/** GET /api/contact/token : jeton anti-spam, demandé à l'ouverture du formulaire. */
export default defineHandler(async (event): Promise<{ token: string }> => {
  event.res.headers.set('Cache-Control', 'no-store')
  return { token: await createFormToken() }
})
