
"use client";

import { useState } from "react";

const useAccessLinkDialog = () => {
  const [open, setOpen] = useState(false);

  return {
    open,
    setOpen,
  };
};

export default useAccessLinkDialog;
