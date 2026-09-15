
import type {
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
  ReactNode,
  FC,
} from "react";

import "./Button.scss";

type CommonProps = {
  children: ReactNode;
  variant?: "Whitebtn" | "Blackbtn" | "link";
  size?: "lg" | "md";
  classes?: string;
  img?: ReactNode;
};

type ButtonProps = {
  element?: "button";
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> &
  CommonProps;

type AnchorProps = {
  element: "a";
  href: string;
  isExternal?: boolean;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> &
  CommonProps;

type Props = ButtonProps | AnchorProps;

const ContentWrapper = ({
  children,
  img,
}: {
  children: ReactNode;
  img?: ReactNode;
}) => {
  return (
    <span className="button__content">
      {children}

      {img && (
        <span className="button__icon">
          {img}
        </span>
      )}
    </span>
  );
};

const Button: FC<Props> = ({
  variant = "Whitebtn",
  size = "lg",
  img,
  classes = "",
  element = "button",
  children,
  ...rest
}) => {
  const className = [
    "button",
    `button--${variant}`,
    `button--${size}`,
    classes,
  ]
    .filter(Boolean)
    .join(" ");

  if (element === "a") {
    const { isExternal, ...anchorProps } = rest as AnchorProps;

    return (
      <a
        {...anchorProps}
        className={className}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        <ContentWrapper img={img}>
          {children}
        </ContentWrapper>
      </a>
    );
  }

  const buttonProps = rest as ButtonProps;

  return (
    <button
      {...buttonProps}
      type="button"
      className={className}
    >
      <ContentWrapper img={img}>
        {children}
      </ContentWrapper>
    </button>
  );
};

export default Button;

