import type { APIRoute, GetStaticPaths } from 'astro';
import { markdownBody, markdownSlug, publicDocs } from '../lib/public-docs';

export const getStaticPaths: GetStaticPaths = async () => {
  return (await publicDocs()).map((entry) => ({
    params: { slug: markdownSlug(entry) },
    props: { entry },
  }));
};

export const GET: APIRoute = ({ props }) => {
  return new Response(markdownBody(props.entry), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
