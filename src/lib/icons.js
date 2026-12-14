// Icon keys usable in content.js → icon components.
import {
  SiPython, SiPytorch, SiScikitlearn, SiOpencv, SiLangchain, SiNextdotjs, SiReact,
  SiFastapi, SiTailwindcss, SiSupabase, SiPostgresql, SiPandas, SiNumpy, SiGit,
  SiGithub, SiDocker, SiJupyter, SiFigma,
} from 'react-icons/si'
import {
  TbBrain, TbEye, TbHandStop, TbMessages, TbSearch, TbVectorTriangle, TbMicrophone,
  TbRobot, TbChartBar, TbRoute, TbDatabase, TbBrandVscode, TbAsterisk,
} from 'react-icons/tb'

export const icons = {
  python: SiPython,
  pytorch: SiPytorch,
  sklearn: SiScikitlearn,
  opencv: SiOpencv,
  langchain: SiLangchain,
  nextjs: SiNextdotjs,
  react: SiReact,
  fastapi: SiFastapi,
  tailwind: SiTailwindcss,
  supabase: SiSupabase,
  postgres: SiPostgresql,
  pandas: SiPandas,
  numpy: SiNumpy,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  jupyter: SiJupyter,
  figma: SiFigma,
  vscode: TbBrandVscode,
  brain: TbBrain,
  eye: TbEye,
  hand: TbHandStop,
  nlp: TbMessages,
  search: TbSearch,
  vector: TbVectorTriangle,
  mic: TbMicrophone,
  robot: TbRobot,
  chart: TbChartBar,
  route: TbRoute,
  sql: TbDatabase,
}

export const getIcon = (key) => icons[key] || TbAsterisk
