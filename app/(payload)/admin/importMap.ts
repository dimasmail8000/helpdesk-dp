import { CollectionCards } from '@payloadcms/next/rsc'

/**
 * Payload normally generates this map through its CLI. The local Node runtime
 * cannot run that generator, so the built-in dashboard component is registered
 * explicitly. Add custom Payload Admin components here if they are introduced.
 */
export const importMap = {
  '@payloadcms/next/rsc#CollectionCards': CollectionCards,
}
