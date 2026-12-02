import { AlertCircle, LoaderCircle } from 'lucide-react';

export function LoadingState({ label = 'Loading student records…' }) {
  return <div className="page-state"><LoaderCircle className="spin" size={23} /><span>{label}</span></div>;
}

export function ErrorState({ message, onRetry }) {
  return <div className="error-state"><AlertCircle size={20} /><div><strong>Something went wrong</strong><p>{message}</p></div>{onRetry && <button className="button button-outline button-small" onClick={onRetry}>Try again</button>}</div>;
}
