import { createRoot } from 'react-dom/client';

import { App } from '../../src/app/App';
import '../../src/styles/global.css';

createRoot(document.getElementById('root')!).render(<App surface="sidepanel" />);
