import React from 'react';
import {
  FaCandyCane,
  FaXRay,
  FaPills,
  FaIdCard,
  FaBoxes,
  FaBookOpen,
  FaUser,
  FaUserMd,
  FaUserTie,
} from 'react-icons/fa';

const ICON_MAP = {
  candy: FaCandyCane,
  xray: FaXRay,
  pills: FaPills,
  card: FaIdCard,
  box: FaBoxes,
  book: FaBookOpen,
  user: FaUser,
  doctor: FaUserMd,
  tie: FaUserTie,
};

export function IconMapper({ iconKey, className = '', style }) {
  const IconComponent = ICON_MAP[iconKey] || FaBoxes;
  return <IconComponent className={className} style={style} aria-hidden="true" />;
}
