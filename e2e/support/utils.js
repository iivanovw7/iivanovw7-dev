export const HttpStatus = Object.freeze({
	NOT_FOUND: 404,
	OK: 200,
});

export const Selectors = {
	common: {
		buttonIcon: (icon) => {
			return icon
				? `button:has(svg.button-icon__icon use[href='/assets/svg/sprite.svg#${icon}'])`
				: ".button-icon";
		},
		linkIcon: (icon) => {
			return icon ? `a:has(svg.link-icon__icon use[href='/assets/svg/sprite.svg#${icon}'])` : ".link-icon";
		},
		navbar: ".navbar",
		themeSwitch: "label[for='theme-switch']",
	},
	home: {
		buttons: ".home-jobs__buttons-container",
		jobs: ".home-jobs",
		slide: ".home-jobs__slider-slide",
		slider: ".home-jobs__slider-container",
		sliderHeaderBottom: ".home-jobs__slider-header-bottom",
	},
	post: {
		article: ".pages-post__article",
		breadcrumbs: ".breadcrumbs",
		description: ".pages-post__description",
		estimation: ".pages-post__estimation",
		tags: ".pages-post__tags",
		title: ".pages-post__title",
	},
	posts: {
		header: ".pages-posts__header",
		item: ".pages-posts-item",
		itemTitle: ".pages-posts-item__title a",
		sidebarList: ".pages-posts__sidebar-list",
		title: ".pages-posts__title",
	},
};
