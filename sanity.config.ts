import {defineConfig} from 'sanity';
import {structureTool} from 'sanity/structure';
import {visionTool} from '@sanity/vision';
import {schema} from './src/sanity/schemaTypes';

export default defineConfig({
  name: 'default',
  title: 'ALFOHOD.SCOUT Admin',

  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '1355460028289101755',
  dataset: 'production',

  basePath: '/studio',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schema.types,
  },
});
