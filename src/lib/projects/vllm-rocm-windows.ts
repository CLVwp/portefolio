import type { Project } from "./types";

export const project: Project = {
  slug: "vllm-rocm-windows",
  title: {
    fr: "vLLM sur Windows natif + ROCm",
    en: "vLLM on native Windows + ROCm",
  },
  tagline: {
    fr: "J’ai contribué au portage de vLLM sur Windows natif avec AMD ROCm : noyaux GPU GPTQ et AWQ, cache KV en FP8 et validation du serveur sur une Radeon RX 7800 XT.",
    en: "I helped port vLLM to native Windows with AMD ROCm, working on GPTQ and AWQ GPU kernels, FP8 KV caching and server validation on a Radeon RX 7800 XT.",
  },
  year: "2026",
  stack: ["Python", "Triton", "HIP", "ROCm"],
  links: {
    source: "https://github.com/CLVwp/vLLM-ROCm-Windows",
  },
};
