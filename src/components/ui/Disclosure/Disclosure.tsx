import { ReactNode, useId, useState } from "react";
import "./Disclosure.scss";

type DisclosureProps = {
  title: ReactNode;
  children: ReactNode;
  /** Controlled by the parent. Leave out to let the component keep it. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** A heading with a button that shows or hides what follows. Hidden content stays mounted, so it keeps its state. */
export const Disclosure = ({
  title,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
}: DisclosureProps) => {
  const contentId = useId();
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const isOpen = open ?? ownOpen;

  const toggle = () => {
    setOwnOpen(!isOpen);
    onOpenChange?.(!isOpen);
  };

  return (
    <div className="tk-disclosure">
      <h3>
        <button
          type="button"
          className="tk-disclosure__button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={toggle}
        >
          {title}
        </button>
      </h3>
      <div id={contentId} className="tk-disclosure__content" hidden={!isOpen}>
        {children}
      </div>
    </div>
  );
};
