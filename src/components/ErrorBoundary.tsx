// Keeps one view’s runtime error from white-screening the whole app. Shows the
// message (handy for reporting) and a reset button. Also resets when `resetKey`
// changes (i.e. when the user navigates to a different view).
import { Component, type ReactNode } from 'react';
import { TriangleAlert } from 'lucide-react';
import Card from './ui/Card.tsx';
import Button from './ui/Button.tsx';

interface Props {
  resetKey: string;
  children: ReactNode;
  /** Rendered instead of the error card. `null` lets an optional part of a page
   *  (the course band on Themen) disappear rather than take the page with it. */
  fallback?: ReactNode;
}

/** A lazy chunk that failed to arrive (offline after a deploy). React.lazy keeps
 *  the rejection, so re-rendering can never succeed; only a reload fetches again. */
const isChunkError = (e: Error) =>
  /dynamically imported module|Importing a module script failed|error loading dynamically imported|ChunkLoadError|Loading chunk|Unable to preload CSS/i.test(e.message);
interface State { error: Error | null }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };
  static getDerivedStateFromError(error: Error): State { return { error }; }
  componentDidUpdate(prev: Props) { if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null }); }

  render() {
    if (!this.state.error) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;
    // Not a fault: this part of Lexi has never been on this device, and there is no
    // connection to fetch it with.
    const missing = isChunkError(this.state.error) && navigator.onLine === false;
    return (
      <div className="grid place-items-center min-h-[440px]" role="alert">
        <Card pad="none" className="px-8 py-10 max-w-md text-center">
          <TriangleAlert size={28} className="text-accent mx-auto mb-3" />
          <h2 className="text-lg font-bold mb-1">{missing ? 'Not on this device yet' : 'This view hit an error'}</h2>
          <p className="text-dim text-xs mb-4">{missing
            ? 'You’re offline, and this page hasn’t been opened here before. Connect and open it once, and Lexi keeps it.'
            : 'The rest of Lexi is fine. Try again, or switch tabs and come back.'}</p>
          {!missing && <pre className="text-left text-2xs text-red-txt bg-panel2 border border-line rounded-md p-3 overflow-auto max-h-40 whitespace-pre-wrap">{this.state.error.message}</pre>}
          {/* The copy promised a way out; until now the only one was navigating
              away, which is not what "try again" means to anyone reading it. */}
          <Button variant="secondary" size="sm" className="mt-4"
            onClick={() => { if (isChunkError(this.state.error!)) location.reload(); else this.setState({ error: null }); }}>Try again</Button>
        </Card>
      </div>
    );
  }
}
