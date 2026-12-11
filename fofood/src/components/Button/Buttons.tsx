
import type {
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
  ReactNode,
  FC,
} from "react";

import "./Button.scss";

type CommonProps = {
  children: ReactNode;
  variant?: "Whitebtn" | "Blackbtn" | "link" | "Pinkbtn" | "PinkBgbtn";
  className?: string;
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

const ContentWrapper: FC<{
  children: ReactNode;
  img?: ReactNode;
}> = ({ children, img }) => {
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
  img,
  className = "",
  element = "button",
  children,
  ...rest
}) => {
  const combinedClassName = [
    "button",
    `button--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (element === "a") {
    const { isExternal, ...anchorProps } = rest as AnchorProps;

    return (
      <a
        {...anchorProps}
        className={combinedClassName}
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
      className={combinedClassName}
    >
      <ContentWrapper img={img}>
        {children}
      </ContentWrapper>
    </button>
  );
};

export default Button;
