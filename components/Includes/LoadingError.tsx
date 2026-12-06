import React from "react";

interface LoadingError {
  loading: boolean;
  error: string | null;
}

const LoadingError: React.FC<LoadingError> = ({ loading, error }) => {
  if (loading) {
    return <div>Processing ...</div>;
  }
  if (error) {
    return <div>{error}</div>;
  }
  return null;
};

export default LoadingError;