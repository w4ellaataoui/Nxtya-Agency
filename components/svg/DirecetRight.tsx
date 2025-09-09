function DirectRight(props: any) {
  const { color, width, height } = props;

  return (
    <svg
      width={width || "24"}
      height={height || "24"}
      color={color || ""}
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21.0781 10.1471L8.16396 12.3297C5.09819 12.8455 4.499 16.9887 7.29059 18.3553L10.5441 19.948C11.4478 20.3904 12.091 21.233 12.2793 22.2215L12.9572 25.7799C13.5389 28.8331 17.6873 29.3403 18.9997 26.5271L24.512 14.6464C25.5964 12.3092 23.6185 9.71769 21.0781 10.1471Z"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default DirectRight;
