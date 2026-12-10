import { type ReactNode } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";

import { Title } from "../typography/Title";

export type DialogifySize = "sm" | "md" | "lg" | "xl";

const SIZE_CLASS: Record<DialogifySize, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export type DialogifyProps = {
  title: string;
  /**
   * Optional subtitle under the title.
   * Declared for API symmetry; not currently rendered.
   */
  description?: string;
  /** Defaults to `"md"`. */
  size?: DialogifySize;
  /** Trailing header actions, beside the title. */
  actions?: ReactNode;
  /** Dim this dialog while another dialog is stacked on it. */
  faded?: boolean;
  /** Defaults to `10`. */
  zIndex?: number;
  isOpen: boolean;
  onClose: () => void;
  /** Body content under the title (forms, {@link DialogBody}, actions, etc.). */
  children: ReactNode;
};

/** Headless UI modal shell. Control open state with `isOpen` / `onClose`. */
export const Dialogify = ({
  title,
  isOpen,
  onClose,
  size = "md",
  actions,
  faded = false,
  zIndex = 10,
  children,
}: DialogifyProps) => {
  return (
    <>
      <Dialog
        open={isOpen}
        as="div"
        className="relative focus:outline-none"
        style={{ zIndex }}
        onClose={onClose}
      >
        <div
          className="fixed inset-0 w-screen overflow-y-auto"
          style={{ zIndex }}
        >
          <div className="flex min-h-full items-center justify-center p-1 sm:p-2 md:p-4">
            <DialogPanel
              transition
              className={`w-full rounded-xl bg-white/5 p-2 pt-4 sm:p-4 md:p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0 ${faded ? "backdrop-contrast-50" : ""} ${SIZE_CLASS[size]}`}
            >
              <div
                className={
                  actions
                    ? "mb-4 flex flex-col items-start justify-between gap-2 md:flex-row md:items-center"
                    : "mb-4"
                }
              >
                <DialogTitle as="div">
                  <Title
                    as="h3"
                    text={title}
                  />
                </DialogTitle>
                {actions ? (
                  <div className="flex gap-2 self-end md:self-auto">
                    {actions}
                  </div>
                ) : null}
              </div>
              {children}
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
};
