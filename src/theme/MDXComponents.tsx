// Registers custom components globally, so any .mdx page can use them without imports.
import MDXComponents from '@theme-original/MDXComponents';
import Video from '@site/src/components/Video';
import {Steps, Step} from '@site/src/components/Steps';
import VideoChapters, {Seek} from '@site/src/components/VideoChapters';
import AiNotice from '@site/src/components/AiNotice';

export default {
  ...MDXComponents,
  Video,
  Steps,
  Step,
  VideoChapters,
  Seek,
  AiNotice,
};
