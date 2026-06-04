import React, { forwardRef } from 'react';
import { getImageUrl } from '../lib/constants';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  isHero?: boolean;
}

export const Image = forwardRef<HTMLImageElement, ImageProps>(
  ({ src, isHero, className, alt, style, ...props }, ref) => {
    // If it's an unsplash URL without query params string, format it
    const baseUrl = src.split('?')[0];
    const url1920 = getImageUrl(baseUrl, 1920, 90);
    const url3840 = getImageUrl(baseUrl, 3840, 100);

    return (
      <div className="overflow-hidden w-full h-full relative" style={style}>
        <img
          ref={ref}
          src={url3840}
          srcSet={`${url1920} 1920w, ${url3840} 3840w`}
          sizes="100vw"
          loading={isHero ? "eager" : "lazy"}
          decoding={isHero ? "auto" : "async"}
          className={`w-full h-full object-cover ${className || ""}`}
          alt={alt || ""}
          {...props}
          // @ts-ignore
          fetchPriority={isHero ? "high" : "auto"}
        />
      </div>
    );
  }
);
Image.displayName = 'Image';
