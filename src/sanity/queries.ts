import { client } from '@/sanity/client';
import groq from 'groq';

export async function getTeamMembers() {
  try {
    return await client.fetch(groq`*[_type == "teamMember"]{
      _id,
      name,
      rank,
      bio,
      "imageUrl": photo.asset->url
    }`);
  } catch (error) {
    console.error("Sanity Fetch Error (getTeamMembers):", error);
    return [];
  }
}

export async function getPrograms() {
  try {
    return await client.fetch(groq`*[_type == "newsStory"] | order(date desc) {
      _id,
      title,
      slug,
      content,
      date,
      "imageUrl": featuredImage.asset->url
    }`);
  } catch (error) {
    console.error("Sanity Fetch Error (getPrograms):", error);
    return [];
  }
}

export async function getStoreItems() {
  try {
    return await client.fetch(groq`*[_type == "menuItem"]{
      _id,
      name,
      price,
      category,
      "imageUrl": image.asset->url
    }`);
  } catch (error) {
    console.error("Sanity Fetch Error (getStoreItems):", error);
    return [];
  }
}

export async function getResources() {
  try {
    return await client.fetch(groq`*[_type == "resource"]{
      _id,
      title,
      description,
      "fileUrl": file.asset->url
    }`);
  } catch (error) {
    console.error("Sanity Fetch Error (getResources):", error);
    return [];
  }
}

export async function getSiteSettings() {
  try {
    return await client.fetch(groq`*[_type == "siteSettings"][0]{
      title,
      description,
      contactEmail,
      contactPhone,
      "logoUrl": logo.asset->url
    }`);
  } catch (error) {
    console.error("Sanity Fetch Error (getSiteSettings):", error);
    return null;
  }
}

export async function getHero() {
  try {
    return await client.fetch(groq`*[_type == "hero"][0]{
      title,
      subtitle,
      "imageUrl": backgroundImage.asset->url
    }`);
  } catch (error) {
    console.error("Sanity Fetch Error (getHero):", error);
    return null;
  }
}

export async function getGallery() {
  try {
    return await client.fetch(groq`*[_type == "gallery"] | order(_createdAt desc)[0...3] {
      _id,
      title,
      "imageUrl": image.asset->url
    }`);
  } catch (error) {
    console.error("Sanity Fetch Error (getGallery):", error);
    return [];
  }
}
