import { error } from "@sveltejs/kit";
import { a as projects } from "../../../../chunks/portfolio.js";
const load = ({ params }) => {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) {
    error(404, "Project not found");
  }
  return {
    project
  };
};
export {
  load
};
