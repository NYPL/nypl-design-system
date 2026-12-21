import { createMultiStyleConfigHelpers } from "@chakra-ui/styled-system";
import { StyleFunctionProps } from "@chakra-ui/system";
import { responsiveSpacing, wrapperStyles } from "./global";
import { screenreaderOnly } from "./globalMixins";
import { setContainerStyles } from "../../utils/setContainerStyles";

// This function creates a set of function that helps us
// create multipart component styles.
const { defineMultiStyleConfig, definePartsStyle } =
  createMultiStyleConfigHelpers(["imgWrapper", "text", "wrapper"]);

interface FeaturedContentBaseStyleProps extends StyleFunctionProps {
  imagePosition: string;
  imageWidth: string;
  isFullWidth: boolean;
}

const FeaturedContent = defineMultiStyleConfig({
  baseStyle: definePartsStyle(
    ({
      imagePosition,
      imageWidth,
      isFullWidth,
    }: FeaturedContentBaseStyleProps) => {
      let imageAtEnd = imagePosition === "end";
      let full = isFullWidth === true;
      let wrapperWidth = "50%";
      if (imageWidth === "oneQuarter") {
        wrapperWidth = "25%";
      } else if (imageWidth === "oneThird") {
        wrapperWidth = "33%";
      } else if (imageWidth === "twoThirds") {
        wrapperWidth = "66%";
      } else if (imageWidth === "threeQuarters") {
        wrapperWidth = "75%";
      }
      return {
        base: {
          bgColor: "v5.surface.subtle.neutral.muted",
          left: full ? "50%" : "auto",
          marginLeft: full ? "-50vw" : "auto",
          marginRight: full ? "-50vw" : "auto",
          position: "relative",
          right: full ? "50%" : "auto",
          width: full ? "100vw" : "100%",
          containerType: "inline-size",
          borderRadius: full ? 0 : "v5.softer",
          // for borderRadius
          overflow: "hidden",
          ...setContainerStyles({
            breakpoint: "base",
            styles: {
              "[data-wrapper]": {
                flexDirection: imageAtEnd ? "column-reverse" : "column",
              },
            },
          }),
          ...setContainerStyles({
            breakpoint: "mobile",
            styles: {
              "[data-wrapper]": {
                flexDirection: imageAtEnd ? "row-reverse" : "row",
                paddingLeft: full ? responsiveSpacing.padding : null,
                paddingRight: full ? responsiveSpacing.padding : null,
              },
              "[data-imagewrapper]": {
                height: "auto",
                width: wrapperWidth,
              },
              "[data-text]": {
                /** The `paddingLeft` attribute is used to adjust the spacing around the
                 * text when the image is positioned at the end. For aesthetic reasons,
                 * we opted to not adjust the spacing around the text when the image is
                 * positioned at the start.
                 * */
                paddingStart: full && imageAtEnd ? 0 : null,
              },
              // On mobile, we are rendering the img element. On larger screens,
              // we're hiding the img and rendering the backgroundImage instead.
              // This ensures the mobile image does not get cropped.
              img: screenreaderOnly(),
            },
          }),
        },
        wrapper: {
          ...wrapperStyles,
          alignItems: "stretch",
          display: "flex",
          maxWidth: full ? "v5.container.maxWidth.desktop" : "100%",
          minHeight: "v5.featuredContent.minHeight",
        },
        text: {
          display: "flex",
          flex: 1,
          flexDirection: "column",
          justifyContent: "center",
          paddingX: "v5.featuredContent.paddingX",
          paddingY: "v5.featuredContent.paddingY",
        },
        imgWrapper: {
          backgroundPosition: "center",
          backgroundSize: "cover",
        },
      };
    }
  ),
});

export default FeaturedContent;
