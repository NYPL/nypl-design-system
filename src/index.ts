/*
 * add-copyright: begin
 * SPDX-License-Identifier: Apache-2.0
 * Copyright 2026 The New York Public Library
 * 
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 * 
 * http://www.apache.org/licenses/LICENSE-2.0
 * 
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * add-copyright: end
 */

import "./styles.scss";

// Note that the NYPL Design System directly re-exports the following
// components for usage in consuming applications.
export {
  Box,
  Center,
  chakra,
  Circle,
  ColorModeScript,
  cookieStorageManager,
  cookieStorageManagerSSR,
  FocusLock,
  Flex,
  Grid,
  GridItem,
  HStack,
  localStorageManager,
  Spacer,
  Square,
  Stack,
  useColorMode,
  useColorModeValue,
  useStyleConfig,
  useMediaQuery,
  useMultiStyleConfig,
  VStack,
} from "@chakra-ui/react";
// Chakra-related exports
export { default as DSProvider } from "./theme/provider";
// Components
export { default as Accordion } from "./components/Accordion/Accordion";
export type {
  AccordionVariants,
  AccordionDataProps,
} from "./components/Accordion/Accordion";
export { default as AlphabetFilter } from "./components/AlphabetFilter/AlphabetFilter";
export type { AlphabetFilterProps } from "./components/AlphabetFilter/AlphabetFilter";
export { default as AudioPlayer } from "./components/AudioPlayer/AudioPlayer";
export type {
  AudioType,
  AudioPlayerProps,
} from "./components/AudioPlayer/AudioPlayer";
export { default as Banner } from "./components/Banner/Banner";
export type {
  BannerVariants,
  BannerBgColors,
  BannerHighlightColors,
  BannerProps,
} from "./components/Banner/Banner";
export { default as Breadcrumbs } from "./components/Breadcrumbs/Breadcrumbs";
export type {
  BreadcrumbsVariants,
  BreadcrumbProps,
  BreadcrumbsDataProps,
} from "./components/Breadcrumbs/Breadcrumbs";
export { default as Button } from "./components/Button/Button";
export type {
  ButtonElementType,
  ButtonProps,
  ButtonSizes,
  ButtonVariants,
} from "./components/Button/Button";
export { default as ButtonGroup } from "./components/ButtonGroup/ButtonGroup";
export type { ButtonGroupProps } from "./components/ButtonGroup/ButtonGroup";
export {
  default as Card,
  CardActions,
  CardContent,
  CardHeading,
} from "./components/Card/Card";
export type { CardProps } from "./components/Card/Card";
export { default as Checkbox } from "./components/Checkbox/Checkbox";
export type { CheckboxProps } from "./components/Checkbox/Checkbox";
export { default as CheckboxGroup } from "./components/CheckboxGroup/CheckboxGroup";
export type { CheckboxGroupProps } from "./components/CheckboxGroup/CheckboxGroup";
export { default as ColorCard } from "./components/StyleGuide/ColorCard";
export { default as DatePicker } from "./components/DatePicker/DatePicker";
export type {
  DatePickerTypes,
  FullDateType,
  CustomTextInputProps,
  DatePickerProps,
} from "./components/DatePicker/DatePicker";
export { default as FeaturedContent } from "./components/FeaturedContent/FeaturedContent";
export type {
  FeaturedContentImageProps,
  FeaturedContentPositionType,
  FeaturedContentProps,
  FeaturedContentWidthType,
} from "./components/FeaturedContent/FeaturedContent";
export {
  default as FeedbackBox,
  useFeedbackBox,
} from "./components/FeedbackBox/FeedbackBox";
export type {
  FeedbackBoxProps,
  FeedbackBoxViewType,
} from "./components/FeedbackBox/FeedbackBox";
export { default as Fieldset } from "./components/Fieldset/Fieldset";
export type { FieldsetProps } from "./components/Fieldset/Fieldset";
export { default as FilterBarInline } from "./components/FilterBarInline/FilterBarInline";
export type {
  FilterBarItemsType,
  FilterBarInlineProps,
} from "./components/FilterBarInline/FilterBarInline";
export {
  default as FilterBarPopup,
  useFilterBarPopup,
} from "./components/FilterBarPopup/FilterBarPopup";
export type { FilterBarPopupProps } from "./components/FilterBarPopup/FilterBarPopup";
export { default as Form, FormField, FormRow } from "./components/Form/Form";
export type { FormProps } from "./components/Form/Form";
export { default as Heading } from "./components/Heading/Heading";
export type {
  HeadingLevels,
  HeadingProps,
  HeadingSizes,
} from "./components/Heading/Heading";
export { default as HelperErrorText } from "./components/HelperErrorText/HelperErrorText";
export type { HelperErrorTextProps } from "./components/HelperErrorText/HelperErrorText";
export { default as Hero } from "./components/Hero/Hero";
export type { HeroProps, HeroVariants } from "./components/Hero/Hero";
export { default as HorizontalRule } from "./components/HorizontalRule/HorizontalRule";
export type { HorizontalRuleProps } from "./components/HorizontalRule/HorizontalRule";
export { default as Icon } from "./components/Icons/Icon";
export type {
  IconAlign,
  IconColors,
  IconNames,
  IconRotations,
  IconSizes,
  IconVariants,
  IconProps,
} from "./components/Icons/Icon";
export { default as Image } from "./components/Image/Image";
export type {
  ComponentImageProps,
  ImageProps,
  ImageRatios,
  ImageSizes,
  ImageTypes,
} from "./components/Image/Image";
export { default as Label } from "./components/Label/Label";
export type { LabelProps } from "./components/Label/Label";
export type {
  DimensionTypes,
  LayoutTypes,
  SectionTypes,
} from "./helpers/types";
export { default as Link } from "./components/Link/Link";
export type { LinkProps, LinkVariants } from "./components/Link/Link";
export { default as List } from "./components/List/List";
export type {
  DescriptionProps,
  ListProps,
  ListVariants,
} from "./components/List/List";
export { default as Logo } from "./components/Logo/Logo";
export type { LogoNames, LogoProps, LogoSizes } from "./components/Logo/Logo";
export { default as MatchMedia } from "../src/__tests__/mediaMatchMock";
export { default as Menu } from "./components/Menu/Menu";
export type {
  ActionItem,
  DividerItem,
  GroupItem,
  ListItemsData,
  MenuProps,
} from "./components/Menu/Menu";
export { ModalTrigger, useModal } from "./components/Modal/Modal";
export type {
  BaseModalProps,
  ConfirmationModalProps,
  DefaultModalProps,
  ModalProps,
  ModalTypeProps,
} from "./components/Modal/Modal";
export { default as MultiSelect } from "./components/MultiSelect/MultiSelect";
export type {
  MultiSelectItem,
  MultiSelectListOverflowTypes,
  MultiSelectProps,
  MultiSelectWidths,
  SelectedItems,
} from "./components/MultiSelect/MultiSelect";
export { default as MultiSelectGroup } from "./components/MultiSelectGroup/MultiSelectGroup";
export type { MultiSelectGroupProps } from "./components/MultiSelectGroup/MultiSelectGroup";
export { default as NewsletterSignup } from "./components/NewsletterSignup/NewsletterSignup";
export type {
  HighlightColorTypes,
  NewsletterSignupProps,
  NewsletterSignupViewType,
} from "./components/NewsletterSignup/NewsletterSignup";
export { default as Notification } from "./components/Notification/Notification";
export type {
  NotificationProps,
  NotificationVariants,
} from "./components/Notification/Notification";
export { default as Pagination } from "./components/Pagination/Pagination";
export type { PaginationProps } from "./components/Pagination/Pagination";
export { default as PlaceholderImage } from "./components/PlaceholderImage/PlaceholderImage";
export type { PlaceholderImageProps } from "./components/PlaceholderImage/PlaceholderImage";
export { default as ProgressIndicator } from "./components/ProgressIndicator/ProgressIndicator";
export type {
  ProgressIndicatorProps,
  ProgressIndicatorSizes,
  ProgressIndicatorTypes,
} from "./components/ProgressIndicator/ProgressIndicator";
export { default as Radio } from "./components/Radio/Radio";
export type { RadioProps } from "./components/Radio/Radio";
export { default as RadioGroup } from "./components/RadioGroup/RadioGroup";
export type { RadioGroupProps } from "./components/RadioGroup/RadioGroup";
export { default as SearchBar } from "./components/SearchBar/SearchBar";
export type { SearchBarProps } from "./components/SearchBar/SearchBar";
export { default as Select } from "./components/Select/Select";
export type {
  LabelPositions,
  SelectProps,
  SelectVariants,
} from "./components/Select/Select";
export { default as SimpleGrid } from "./components/Grid/SimpleGrid";
export type { GridGaps, SimpleGridProps } from "./components/Grid/SimpleGrid";
export { default as SkeletonLoader } from "./components/SkeletonLoader/SkeletonLoader";
export type {
  SkeletonLoaderImageRatios,
  SkeletonLoaderProps,
} from "./components/SkeletonLoader/SkeletonLoader";
export { default as SkipNavigation } from "./components/SkipNavigation/SkipNavigation";
export type { SkipNavigationProps } from "./components/SkipNavigation/SkipNavigation";
export { default as Slider } from "./components/Slider/Slider";
export type { SliderProps } from "./components/Slider/Slider";
export { default as SocialMediaLinks } from "./components/SocialMediaLinks/SocialMediaLinks";
export type { SocialMediaLinkDataProps } from "./components/SocialMediaLinks/SocialMediaLinks";
export { default as StatusBadge } from "./components/StatusBadge/StatusBadge";
export type {
  StatusBadgeProps,
  StatusBadgeVariants,
} from "./components/StatusBadge/StatusBadge";
export { default as StructuredContent } from "./components/StructuredContent/StructuredContent";
export type {
  StructuredContentImagePosition,
  StructuredContentProps,
} from "./components/StructuredContent/StructuredContent";
export { default as StyledList } from "./components/StyledList/StyledList";
export type {
  StyledListProps,
  StyledListTextSizes,
} from "./components/StyledList/StyledList";
export {
  default as SubNav,
  SubNavButton,
  SubNavLink,
} from "./components/SubNav/SubNav";
export { default as Table } from "./components/Table/Table";
export type { TableProps } from "./components/Table/Table";
export {
  default as Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
} from "./components/Tabs/Tabs";
export type { TabsDataProps, TabsProps } from "./components/Tabs/Tabs";
export { default as TagSet } from "./components/TagSet/TagSet";
export type { TagSetProps } from "./components/TagSet/TagSet";
export type {
  TagSetExploreDataProps,
  TagSetExploreProps,
} from "./components/TagSet/TagSetExplore";
export type {
  TagSetFilterDataProps,
  TagSetFilterProps,
} from "./components/TagSet/TagSetFilter";
export {
  Template,
  TemplateBreakout,
  TemplateContent,
  TemplateFooter,
  TemplateFull,
  TemplateHeader,
  TemplateMain,
  TemplateSidebar,
} from "./components/Template/Template";
export { default as Text } from "./components/Text/Text";
export type { TextProps, TextSizes } from "./components/Text/Text";
export { default as TextInput } from "./components/TextInput/TextInput";
export type {
  InputProps,
  TextInputRefType,
  TextInputTypes,
} from "./components/TextInput/TextInput";
export { default as Toggle } from "./components/Toggle/Toggle";
export type { ToggleProps, ToggleSizes } from "./components/Toggle/Toggle";
export { default as Tooltip } from "./components/Tooltip/Tooltip";
export type { TooltipProps } from "./components/Tooltip/Tooltip";
export { default as VideoPlayer } from "./components/VideoPlayer/VideoPlayer";
export type {
  VideoPlayerAspectRatios,
  VideoPlayerProps,
  VideoPlayerTypes,
} from "./components/VideoPlayer/VideoPlayer";
// Hooks
export { default as useCloseDropDown } from "./hooks/useCloseDropDown";
export { default as useFormatNumber } from "./hooks/useFormatNumber";
export { default as useMultiSelect } from "./hooks/useMultiSelect";
export { default as useNYPLBreakpoints } from "./hooks/useNYPLBreakpoints";
export { default as useNYPLTheme } from "./hooks/useNYPLTheme";
export { default as useResponsiveSpacing } from "./hooks/useResponsiveSpacing";
export { default as useScrollFadeStyles } from "./hooks/useScrollFadeStyles";
// Utils
export type { AutoCompleteValues } from "./utils/constantValues";
