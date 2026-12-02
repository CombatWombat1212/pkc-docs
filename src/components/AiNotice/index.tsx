import React from 'react';
import Admonition from '@theme/Admonition';

/**
 * The same notice at the bottom of every video page. Edit the wording here once
 * and it changes everywhere: <AiNotice />
 */
export default function AiNotice(): React.ReactElement {
  return (
    <Admonition type="note" title="AI Usage Notice">
      The video description, and chapters above were written by AI based on a transcript of the attached video.
      For the most accurate information, watch the video.
    </Admonition>
  );
}
