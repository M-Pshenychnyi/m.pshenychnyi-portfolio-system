import { collection, config, fields } from "@keystatic/core";

// GitHub-режим: на живому сайті (production-збірка) або локально, коли
// dev запущено зі змінною NEXT_PUBLIC_KEYSTATIC_GITHUB=1 (потрібно один раз,
// щоб створити GitHub App з екрана налаштування Keystatic). Інакше локальний режим.
const useGithub =
  process.env.NODE_ENV === "production" ||
  process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGithub
    ? { kind: "github", repo: "M-Pshenychnyi/m.pshenychnyi-portfolio-system" }
    : { kind: "local" },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*/",
      slugField: "slug",
      entryLayout: "content",
      format: { contentField: "content" },
      columns: ["order", "draft"],
      // Кнопка превʼю в адмінці: вмикає режим превʼю й відкриває кейс (і чернетку) на сайті.
      previewUrl: "/api/preview/start?to=/work/{slug}",
      schema: {
        title: fields.text({
          label: "Title",
          description: "Case name, as visitors will see it. Example: Barbershop website redesign.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Address (slug)",
          description:
            "Last part of the page address, e.g. barbershop-redesign. Only lowercase English letters, digits and hyphens. Cannot be changed later without breaking links.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9]+(-[a-z0-9]+)*$/,
              message: "Use only lowercase English letters, digits and hyphens, e.g. barbershop-redesign.",
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description: "What you did in this project. Example: Product designer.",
        }),
        year: fields.integer({
          label: "Year",
          description: "Year the project was finished. Example: 2026.",
        }),
        order: fields.integer({
          label: "Order",
          description: "Position on the site: 1 is shown first. Each case needs its own number, no repeats.",
          validation: { isRequired: true },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description: "Short labels such as Mobile or E-commerce. One tag per item.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description: "One sentence shown on the case card. Example: Full redesign of the website.",
          multiline: true,
        }),
        cover: fields.image({
          label: "Cover",
          description: "Main picture of the case, shown on the card.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
        coverAlt: fields.text({
          label: "Cover description (alt)",
          description:
            "Describe the cover for people who cannot see it. Example: Laptop screen showing the website.",
        }),
        content: fields.markdoc({
          label: "Case text",
          description: "Task, process, solution and result. You can mix text and pictures.",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
        titleEn: fields.text({
          label: "Title (English)",
          description: "English version of the title. If empty, the Ukrainian one is shown.",
        }),
        roleEn: fields.text({
          label: "Role (English)",
          description: "English version of the role. If empty, the Ukrainian one is shown.",
        }),
        tagsEn: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags (English)",
          description: "English tags. If empty, the Ukrainian ones are shown.",
          itemLabel: (props) => props.value,
        }),
        summaryEn: fields.text({
          label: "Short description (English)",
          description: "English version of the card text. If empty, the Ukrainian one is shown.",
          multiline: true,
        }),
        coverAltEn: fields.text({
          label: "Cover description (English)",
          description: "English alt text for the cover. If empty, the Ukrainian one is used.",
        }),
        contentEn: fields.markdoc({
          label: "Case text (English)",
          description: "English version of the case text. If empty, the Ukrainian text is shown.",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Turn on to hide this case from the site until it is ready.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Sharing image (OG)",
          description: "Picture shown when the link is shared in messengers and social networks.",
          directory: "public/images/work",
          publicPath: "/images/work/",
        }),
      },
    }),
  },
});

