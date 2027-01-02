export const INSTALLER_FILENAME = "Kinetics_3.7.0_x64_en-US.msi";
export const INSTALLER_URL =
  process.env.NEXT_PUBLIC_DOWNLOAD_URL?.trim() || `/downloads/${INSTALLER_FILENAME}`;
