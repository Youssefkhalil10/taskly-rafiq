import React from "react";
type ContentProps = {
  isMenuOpen: boolean;
};
export default function Content({ isMenuOpen }: ContentProps) {
  return (
    <>
      {isMenuOpen ? (
        ""
      ) : (
        <div className="flex-1 overflow-y-auto text-center">
          <h2>Our Content</h2>
        </div>
      )}
    </>
  );
}
