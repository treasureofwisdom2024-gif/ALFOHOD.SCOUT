import { groq } from "next-sanity";

// 1. استعلام الصفحة الرئيسية (المستخدم في PageBuilder)
export const HOME_PAGE_QUERY = groq`
  *[_type == "siteSettings"][0]{
    homePage->{
      title,
      content[]{
        ...,
        _type == "hero" => {
          ...,
          "bgImage": bgImage.asset->url
        },
        _type == "team" => {
          ...,
          team[]{
            ...,
            "imageUrl": icon.asset->url
          }
        }
      }
    }
  }
`;

// 2. استعلام جلب القادة (Authors/Team)
export const GET_AUTHORS_QUERY = groq`
  *[_type == "author"] | order(name asc) {
    _id,
    name,
    "slug": slug.current,
    "imageUrl": image.asset->url,
    bio
  }
`;

// 3. استعلام جلب آخر الأخبار (Posts)
export const GET_POSTS_QUERY = groq`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    "imageUrl": mainImage.asset->url,
    categories[]->{ title }
  }
`;

// 4. استعلام إعدادات الموقع (Logo, Title)
export const SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0]{
    siteTitle,
    "logoUrl": logo.asset->url,
    footer
  }
`;
