import { type SchemaTypeDefinition } from 'sanity';
import { localeString, localeText } from './localizedFields';
import { newsStory } from './newsStory';
import { teamMember } from './teamMember';
import { menuItem } from './menuItem';
import { scoutResource } from './resource';
import { hero } from './hero';
import { gallery } from './gallery';
import { siteSettings } from './siteSettings';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    localeString,
    localeText,
    hero,
    gallery,
    newsStory,
    teamMember,
    menuItem,
    scoutResource,
    siteSettings,
  ],
};
