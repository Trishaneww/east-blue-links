import { WelcomeScreen } from '@/components/welcome-screen';

export function AskForYourLink() {
  return (
    <WelcomeScreen>
      <h1 className="mt-6 text-headline lg:mt-0 leading-tight text-ink">
        Ask the group for your link.{' '}
        <span className="text-headline-grey">
          Everyone gets their own, by iMessage.
        </span>
      </h1>
      <p className="mt-3 text-body text-ink-secondary">
        Open it on this phone and you&apos;ll stay signed in for the whole
        break.
      </p>
    </WelcomeScreen>
  );
}
