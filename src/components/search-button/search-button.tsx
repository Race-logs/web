import { DisabledSearchButton } from "./disabled/disabled-search-button";
import { LoadingSearchButton } from "./loading/loading-search-button";
import { ReadySearchButton } from "./ready/ready-search-button";
import { RetrySearchButton } from "./retry/retry-search-button";
import "./styles.css";

type SearchButtonProps = {
  onClick: () => void;
  status: "ready" | "loading" | "disabled" | "retry";
};

export const SearchButton = ({ onClick, status }: SearchButtonProps) => {
  switch (status) {
    case "disabled":
      return <DisabledSearchButton />;
    case "loading":
      return <LoadingSearchButton />;
    case "retry":
      return <RetrySearchButton onClick={onClick} />;
    default:
      return <ReadySearchButton onClick={onClick} />;
  }
};
