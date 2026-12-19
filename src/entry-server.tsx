import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import createEmotionServer from '@emotion/server/create-instance';
import App from './App';

// Same key as Emotion's default client cache, so the browser adopts these styles on hydration
const EMOTION_CACHE_KEY = 'css';

/** Renders the page to HTML plus the MUI (Emotion) style tags it needs, for the build-time pre-render. */
export const renderPage = () => {
  const emotionCache = createCache({ key: EMOTION_CACHE_KEY });
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(emotionCache);

  const appHtml = renderToString(
    <StrictMode>
      <CacheProvider value={emotionCache}>
        <App />
      </CacheProvider>
    </StrictMode>,
  );
  const styleTags = constructStyleTagsFromChunks(extractCriticalToChunks(appHtml));
  return { appHtml, styleTags };
};
