import type { ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

import styles from "./AccessibilityIcon.module.scss";

export type AccessibilityIconProps = ComponentPropsWithoutRef<"svg">;

export function AccessibilityIcon({ className, ...props }: AccessibilityIconProps) {
  return (
    // <svg
    //   {...props}
    //   className={clsx(styles.icon, className)}
    //   xmlns="http://www.w3.org/2000/svg"
    //   viewBox="0 0 24 24"
    //   fill="none"
    //   stroke="currentColor"
    //   strokeWidth="1.8"
    //   strokeLinecap="round"
    //   strokeLinejoin="round"
    //   aria-hidden="true"
    //   focusable="false"
    // >
    //   <circle cx="12" cy="12" r="10" />
    //   <circle cx="12" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    //   <path d="M6.5 9.5 12 11l5.5-1.5" />
    //   <path d="M12 11v3.5" />
    //   <path d="m8.5 19 3.5-4.5 3.5 4.5" />
    // </svg>

    <svg
      {...props}
      className={clsx(styles.icon, className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M14.17 8C14.17 8.81 14.01 9.613 13.7 10.361C13.39 11.11 12.94 11.79 12.36 12.363C11.79 12.936 11.11 13.39 10.36 13.7C9.61 14.01 8.81 14.17 8 14.17C7.19 14.17 6.39 14.01 5.64 13.7C4.89 13.39 4.21 12.936 3.64 12.363C3.06 11.79 2.61 11.11 2.3 10.361C1.99 9.613 1.83 8.81 1.83 8C1.83 7.19 1.99 6.387 2.3 5.639C2.61 4.89 3.06 4.21 3.64 3.637C4.21 3.064 4.89 2.61 5.64 2.3C6.39 1.99 7.19 1.83 8 1.83C8.81 1.83 9.61 1.99 10.36 2.3C11.11 2.61 11.79 3.064 12.36 3.637C12.94 4.21 13.39 4.89 13.7 5.639C14.01 6.387 14.17 7.19 14.17 8Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.182"
      />
      <path
        d="M4.92 5.985L8 6.956L11.08 5.985M8 6.956V8.633L6.07 11.77M8 8.633L9.93 11.77"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.182"
      />
      <path
        d="M8.88 4.993C8.88 5.227 8.79 5.451 8.62 5.617C8.46 5.782 8.23 5.875 8 5.875C7.77 5.875 7.54 5.782 7.38 5.617C7.21 5.451 7.12 5.227 7.12 4.993C7.12 4.76 7.21 4.535 7.38 4.37C7.54 4.205 7.77 4.112 8 4.112C8.23 4.112 8.46 4.205 8.62 4.37C8.79 4.535 8.88 4.76 8.88 4.993Z"
        fill="currentColor"
      />
    </svg>
  );
}
