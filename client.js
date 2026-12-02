/**
 * Client Front UI — one plugin: three modules plus the merged composer and
 * shared UI layers (pickers, icons, glass hints).
 *
 * This file is the merged shell template; `tools/build-front-ui.mjs` fills in
 * the module factories and writes `client-front-ui/client.js`. Edit the module
 * sources and re-run the builder; do not hand-edit the generated bundle.
 */
window.__ModuleLoader__.load({
  id: 'dsh-client-front-ui',
  factory(require) {
    /** Module: createRailModule. */
    function createRailModule(require) {
		const React = require('react')
		const { createElement: h, useEffect, useState, useSyncExternalStore } = React

		/** Package name, used as the style-tag owner and the diagnostic prefix. */
		const PKG = 'dsh-plugin-sidebar'
		/** Locale namespace owned by this plugin. */
		const NS = 'plugin.sidebar'
		/** Identity of the single stylesheet this plugin installs. */
		const CSS_TAG = 'dsh-client-front-ui/rail.css'

		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			home: '回到会话',
			'home.current': '已经在会话里',
			panels: '全局面板',
			changelog: '更新日志',
		}
		/** English dictionary, checked complete against the zh key set. */
		const en = {
			home: 'Back to conversation',
			'home.current': 'Already in the conversation',
			panels: 'Global panels',
			changelog: 'Changelog',
		}

		//#region icons
		/**
		 * Draw one outline glyph on the 24px grid the shipped icons use.
		 * @param size - rendered edge length in px.
		 * @param children - path nodes.
		 * @returns the svg element.
		 */
		function glyph(size, children) {
			return h(
				'svg',
				{
					width: size,
					height: size,
					viewBox: '0 0 24 24',
					fill: 'none',
					stroke: 'currentColor',
					strokeWidth: 1.7,
					strokeLinecap: 'round',
					strokeLinejoin: 'round',
					'aria-hidden': 'true',
					focusable: 'false',
				},
				children,
			)
		}

		/**
		 * Supplied brand mark: a solid whale whose belly, eye and tail gaps are
		 * the artwork's own transparent negative space. It ships inline as a mask
		 * source; the brand modifier below keeps its ink black.
		 */
		const BRAND_ART = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAMWklEQVR42u2deawdZRXAf3fpa6FsRZZqKCgCkWCwCAZxQa0iaIQqEIhVpCUiqGCQRRMS1BA1FSS1/EGCtRVZtFoMKqCFqCgGEQwVigJStmBBZam0VF65c+de/5hzeCefs3yz3Hvfe8xJJu/19d6Z7zvbd/aBGmqooYYaaqihhhpqqKGGGmp4NUFjCq+7adbfN3/vAz3ztzx46Jt71BCDpLYgftowYWMKcXto/rYb8FbgYGAf4DVAADwJ3AHc4khGEjTlM7sB14vkHAds9fz+tOf4lvn3LsApwA3As4KcpOsH8p2WBwEAfm6+u8RI27RAYlMQ0c64Wkav283PA74h3G2R3AU65hqXvz8GnGienQRKnPfI98ZFym7wJN6k1T7KuWU3sJsg/nmD9ECuUNSFXoH8/zXArp4b1PWp6nlZfm4F9vYgYBn86NqajYo5HUdXN4C9gH2BNwBzgZ2B7WSz48ALwL+BjcLlm4GTgS/LdxEEtxKQGorErAQ+bZAbZqy3D+wBbAB2NNZTG/g+cBowZohbNWwPvFS1ngZ4rSBwBbBeOKrveW1zOL4Tw+326srPDcBMYQIfrtU1H2cky5WmxfKZdkXqyGqG64ThPlLmhnZRbeBY4CfAphjEuvravQL5jFU1aYjXqyOfv8iswwf0c18zhNZ7hrKWEDjb2W+zBPLH5Pevm33+tay6mSFif6+D8EA21fVEpN18ns8rtx6f03JR5rkmhgB2HX3gl8DbExgPDyvL+i6L5J4vy/23lOH6jwF/cbg8yInAspdKwKlms76IQZDrqqA4AofAtcDrM4jQTFBZDeB8R7rU8vIG3dxcWYzl9u4QkR6HoDVGIvMQ4NcZBOgZpurL+bTQuQcpBsI+cpj/yRAyNKGSLXk5/0NyeIwa8e5B3AWOyUEE3c+NHgRwpS0EFhimtIh/E3CGWGR3OwZI4Ki4PvBEHivnXMc66U2SKzT6dGEGR7rSvCrnfpQID4oZqXAS8DvR7f2Y87AbwzR94Le+yP+20fPdSYR8l6P6wIUxxkISAS4swFCq9o4Qn+YmB+EdDwNE7/FNH52/zNMmnwxE6BqPeEaMrnZV0FGGsfIQoAcsBf5gcBMUsPgOz0L+RcZs6k2RS9XELcDsBCKoeppjHL8izOV7fsQR8M9J1lTL6LWpwPlxl+ri24AdEoig+/xRiXOtW4JBlqSZZ28EXjRi3ZuClxLhNyZM0YghwJEF1FAZi60nh/jMOPWo7vbvC4rXZCXCmgSzURFw0xCsu9Bw/1FxDp3+47OT0NSsggjLYuJFKhUHAP8dsJWn67g0Dvkao95dsk1TWfWk6d1zY5w1RcSpAzzzFPm/MAmqRhz3L51m3G/FX23vj8cQwbX6qpIEq3ZulTxIw0V+w2Sgnjdf7E1DImjA8OgYdaS/fyEhfFAU8X1J8Iwl+SX64POmKffHWSFbgXfFEEE1wTGSW87rH3QdxG8CzszKA2sc/YEU29Zyj02iBFNQWtRb/o/xROMkYQ5wlYe9H5pzo2/CzCslDUuMCfx/8I4UagceqcReQXd81ER4Qfbungkz5ecFGVohdPCwAbgMONA3gaPUPsFJcGMKk9qygAeAx0WsxsTDfJ3EvOc6Gwhy5GdHAVrotTOwVrz+tbLXnln/opR4Uk/+/giwHFgH3CMWjyK+n1Ec8MoH74vxBpVLVomdnAQ7AfOBz4lDs2WEyZrQqEkfaeyadZ7p7OuwjBSpmpZXxjB1LsY70BQ1uWrn2pjwtC2kSsoCnQfcXyDJXkV2LC4en1VZERprZQ/Zx9oMS+hlUxDQFrVVqMzntBju1wXPF2rO8EjSu5QfIyolvLcCs843H/CMODsrgJ8BTzs5ax8/YSNRfWmWBeT6FYVLGS93kBOaA2qPAmV0bnJ8DDhHkNMvUCnhe6BeKTVJOPWk50uYwSfgFngSzOLpbWVLGW91Hqg3fhb/Mj+foq15wNUVS4Mif30ME1ipPdxIQ9fzHPFB/iaiyuxStZ4PO+IWmoz93AoKSd16nUUmCdKpQPX05H5nAO8FDjHPaxlCvEWkugoJVMLfXUWh7fMJBAgly09F5mTTSMQBwJ0Vet7uwbveVC5YaVhYkfSpt/u9svofogLRfgKFFwygVLttnJ1VFVpJgVQZqKp5EdjPGAlKhCsqIIIS4IwqCLAthgD6gM9X8YCUzBvAV0oezrrWi+V+B0uYoS/3tomYluSJHy2RUrTq7+CyGiLri4cNyBPtGYRcDJxlPMeipeAd+bnZePE7OV49YhF9sUQznq79CUktlm5l2pyigu73CSSVBFUNS0pKQkDU3bLBnGPnpkQ8by6oivTMuroq9fx0itPRqfggziLCaSXOBHsIq5d6egIBGsChBYmtvsKiKtRzk6g7JU6MuoKYo4dAgECetUrUQ9sniOWAlR6V2D1jpFf//x7xeJs5nqXBya1EpYiqkkoR4IkEAjRMGXrpB+UgwneAS+T3LvnL520UdqHZl1vN3ALuyqnDFQd3iOZoVoGXbyXowtAEnfYfghS4Ttv1Jf0EPccuiPFFdB+rCxbnfqZK6/CTKS56xykibQ+xtXU2Ew0gQUkiXCq5C/uMT5lOlTxe9xYTc6qEIePC0W4OdaMgpDGk7nrd2H5i04clHDUbt7lNoqXrnWxeHu7/cdXOaRv4W4oUBIMQuxwe8/EVhCyChMbBItL0vkE0cq9wbNw4KXiMqCmhyfBmTCgRlldAhNAUEnQLVjSv82j+KAQneDarnTNkKVBveRbxadNh96KdMqj975pRJ686+BlJ0gwz4a6ifojErYZdeaEEf8ikHRuD2OBVGWKuXLByyFJgn/WlERSP6b5PHtQQD73hOz1EXFXUgiFNFIkb1nT7EEvnFfm3J4xlqNTsaxD1s/ZSNqfE+TtRoWmrgmyZr0hb0/TFAeSW0w7tQwbNcCriJ3o2LveJkvllVFErIYzg853Th6CK1O5fOixpVzd9nQcROmZGQxEiKMfPEg91zKPr3GWW1QMkQmDC8bMGZXomcdcHPQig4r/JxIlaOb3cT4hv8QJRYcAVRHPgsmoqNVSxC1Fmq6hpGmaUsY9TQcarKBF+6sFdyiX3EdWJ+kyYsu2hmxOq2FYSdeqkSZau84gKqrTDlAEgw7b2XjmM95GgU9ZBp4u9KWaWZxr3701UDBCabhRb4v24SGKaSlLEnFOhKtJEziWjQL7LXUs8N9ZxJhVmEUFNyvsTEuO2weG8jHsqgq6uMF50XUJH5VChnTHQKKtOxmdOw9kpZ03XBL+WpxQR2FDFXSX8A0X+jeLttibDQFct4bjPc2NKhB8ykeNtp9j+2xHV1vdTunI6ps93dsI9lSh7MTHaMihwBrzklGK2Rk0I3dj+Jk7U9STCbaLnk+x7ReLiHCbvnUT1pXFEULU5X6yqvJaRxrrWEvWHzczwWYZ+HhwpgbAwBxGeNn6COz9NuWsO8JxHKbje8x9Eg1bjCNs2ax0vWHilZ8/DRI3d7zYS0BiVNOjGjjWcmqfMew3JBV7bexLA3jMgaiUl5rBsmy7H8QLqyJ3e2Ceqnlg86nnburGPmlLGIMf8ni7wK6I2oPmirw8y1ks3R2hYTdXVTFRv29YgPX8+UFAd2XZTS4wb5NxqjpoI7zcb6+TIJlmu2uJUYRften9KiLpdguo8iIkOnbCEeTqeUug1EiLMN30FvrMVAkOwfkbUNW+e9yHgq0TzPXcVKRiT9R4qaw0KzDMNHQKcNWoC2IfvzsTY97Cg6VflDIi+6ezZQFQ4+5SErrclNPC5zecdp8PSfnYt0YzpkR3GSWbZ+c6BN4qcbTemW929vivnwmVysPrMtH5WnLOTHGtoUsywV07oScJimTERR9Wobet8NMT9ONF0xNXOZ3Wq+95ENaSz5fsvAf+USOsj4gO5U9cnFVh9uFjEP2ve/6CmUVmr5V9EPby7OPmOdsE8yaR+3Ys1zXaUCOVDMaHmKojhDg5x1c6DRO8e2DPDk816s0drKr5lym50FlElwc1M9On2HQvIHV9vryDmgEzqhn+SqLT9w04YYdIjscFw3nq0L9GguqPFK55HufamjUSz9/9INDx1nXnzEaa/oP9qfpFbw7wmytbQ70DUpvpm+WlfbTLDrGmbmJDPyaH4mFyPEvU0jCdIX28qvX6qMcQzouk7vqXAPXtT9Z1fjRE90yZsXH0eVzPUyPhsDTXUUEMNNdRQQw011FBDDTXUMCXgf34oLq3idMAFAAAAAElFTkSuQmCC'

		/**
		 * Paint the brand mark in the brand's own ink: unlike every other rail
		 * glyph, the whale keeps pure black (the mark's real colour) instead of
		 * following the button's label colour, so it never turns grey.
		 * @param props - rendered edge length in px.
		 * @returns the masked span.
		 */
		function BrandArtIcon({ size = 20 }) {
			const image = 'url("' + BRAND_ART + '")'
			return h('span', {
				className: 'dsh-plugin-sidebar__icon dsh-plugin-sidebar__icon--brand',
				style: { width: size, height: size, maskImage: image, WebkitMaskImage: image },
				'aria-hidden': 'true',
			})
		}

		/** The hover face of the whale button: the conversation ("home") glyph. */
		function HomeIcon({ size = 20 }) {
			return glyph(size, [
				h('path', { key: 'roof', d: 'M3.4 9.9 12 3.2l8.6 6.7' }),
				h('path', { key: 'walls', d: 'M5.7 9.2V19a1.8 1.8 0 0 0 1.8 1.8h9a1.8 1.8 0 0 0 1.8-1.8V9.2' }),
				h('path', { key: 'door', d: 'M9.9 20.8v-5.3h4.2v5.3' }),
			])
		}

		/** The Plugins panel glyph. */
		function PlugIcon({ size = 20 }) {
			return glyph(size, [
				h('path', { key: 'pin-a', d: 'M9 3.2v3.6' }),
				h('path', { key: 'pin-b', d: 'M15 3.2v3.6' }),
				h('path', {
					key: 'body',
					d: 'M6.4 6.8h11.2v3.1a5.6 5.6 0 0 1-5.6 5.6 5.6 5.6 0 0 1-5.6-5.6z',
				}),
				h('path', { key: 'cord', d: 'M12 15.5v2.1a3.1 3.1 0 0 0 3.1 3.1' }),
			])
		}

		/** The Scheduled tasks panel glyph: an alarm clock, drawn on the same 24px grid. */
		function AlarmIcon({ size = 20 }) {
			return glyph(size, [
				h('circle', { key: 'dial', cx: 12, cy: 13.9, r: 6.7 }),
				h('path', {
					key: 'bell-left',
					d: 'M6.4 9.9C4.6 9.4 3 8 2.8 6.4c-.1-.9.6-1.5 1.4-1.4 1.5.2 3 1.5 3.9 3.1',
				}),
				h('path', {
					key: 'bell-right',
					d: 'M17.6 9.9c1.8-.5 3.4-1.9 3.6-3.5.1-.9-.6-1.5-1.4-1.4-1.5.2-3 1.5-3.9 3.1',
				}),
				h('path', { key: 'stem', d: 'M12 7.2V4.7' }),
				h('path', { key: 'cap', d: 'M10.7 4.7h2.6' }),
				h('path', { key: 'leg-left', d: 'M7.6 19.4 6.6 21.5' }),
				h('path', { key: 'leg-right', d: 'M16.4 19.4 17.4 21.5' }),
				h('path', { key: 'minute', d: 'M12 13.9V10.2' }),
				h('path', { key: 'hour', d: 'M12 13.9l2.8 2.1' }),
			])
		}


		/** Fallback glyph for a panel this plugin does not know by name. */
		function GridIcon({ size = 20 }) {
			return glyph(size, [
				h('rect', { key: 'a', x: 3.6, y: 3.6, width: 7, height: 7, rx: 2 }),
				h('rect', { key: 'b', x: 13.4, y: 3.6, width: 7, height: 7, rx: 2 }),
				h('rect', { key: 'c', x: 3.6, y: 13.4, width: 7, height: 7, rx: 2 }),
				h('rect', { key: 'd', x: 13.4, y: 13.4, width: 7, height: 7, rx: 2 }),
			])
		}

		/** Known panel ids, keyed the way the shipped packages register them. */
		const PANEL_ICONS = { plugins: PlugIcon, schedules: AlarmIcon }

		/**
		 * Pick the glyph for one global panel.
		 * @param id - the panel registration id.
		 * @returns the icon component.
		 */
		function iconFor(id) {
			return PANEL_ICONS[id] ?? GridIcon
		}
		//#endregion

		//#region changelog
		/**
		 * What this bundle changed, newest first. One heading line per release
		 * (`time | title`) and a couple of short lines under it — the detail page
		 * shows them verbatim.
		 */
		const CHANGELOG = {
			zh: [
				{
					time: '2026-11-24 10:00',
					title: '账户入口收进边栏',
					lines: ['边栏底部改为头像按钮，点击展开原「更多」菜单', '未登录时显示用户图标'],
				},
				{
					time: '2026-11-23 21:40',
					title: '新增更新日志',
					lines: ['插件详情页新增可折叠的更新日志'],
				},
				{
					time: '2026-11-23 21:05',
					title: '更名「插件边栏」',
					lines: ['插件更名为「插件边栏」', '更新插件图标'],
				},
				{
					time: '2026-11-23 20:55',
					title: '图标细节调整',
					lines: ['优化鲸鱼与自动化任务图标样式'],
				},
				{
					time: '2026-11-23 20:45',
					title: '图标适配主题',
					lines: ['图标接入宿主主题配色'],
				},
				{
					time: '2026-11-23 20:30',
					title: '首个版本',
					lines: [
						'插件与自动化任务收进左侧边栏',
						'点击左上角鲸鱼图标返回会话（悬停显示首页标识）',
						'移除顶部品牌栏，新建会话按钮上移',
					],
				},
			],
			en: [
				{
					time: '2026-11-24 10:00',
					title: 'Account menu in the rail',
					lines: ['The rail foot is now an avatar button opening the same menu', 'Shows a person icon while signed out'],
				},
				{
					time: '2026-11-23 21:40',
					title: 'Changelog added',
					lines: ['A collapsible changelog on the plugin page'],
				},
				{
					time: '2026-11-23 21:05',
					title: 'Renamed to Plugin Rail',
					lines: ['The plugin is now called Plugin Rail', 'Updated the plugin icon'],
				},
				{
					time: '2026-11-23 20:55',
					title: 'Icon tweaks',
					lines: ['Refined the whale and Scheduled tasks icons'],
				},
				{
					time: '2026-11-23 20:45',
					title: 'Icons match the theme',
					lines: ['Icons use the host theme colours'],
				},
				{
					time: '2026-11-23 20:30',
					title: 'First version',
					lines: [
						'Plugins and Scheduled tasks moved into the left rail',
						'Click the whale at the top-left to return to the conversation (hover shows home)',
						'The brand row is gone and New Session moved up',
					],
				},
			],
		}

		/**
		 * Pick the entry list for one active locale.
		 * @param localeId - active locale id read from the locale service.
		 * @returns the entries in display order.
		 */
		function changelogFor(localeId) {
			return String(localeId ?? '').toLowerCase().startsWith('zh') ? CHANGELOG.zh : CHANGELOG.en
		}

		/**
		 * The changelog fold on a package detail page. It renders on this bundle's
		 * page only; every other page gets nothing from this entry.
		 * @param props - locale seat, active-locale hook, and the page subject.
		 * @returns the section, or null on any other page.
		 */
		function ChangelogSection({ t, useActiveLocale, subject }) {
			const [open, setOpen] = useState(false)
			const localeId = useActiveLocale()
			if (subject === undefined || subject === null || subject.kind !== 'bundle') return null
			const name = subject.pkg === undefined || subject.pkg === null ? undefined : subject.pkg.name
			if (name !== PKG) return null
			return h(
				'section',
				{ className: 'dsh-changelog', 'data-open': open ? 'true' : 'false' },
				h(
					'button',
					{
						type: 'button',
						className: 'dsh-changelog__toggle',
						'aria-expanded': open ? 'true' : 'false',
						onClick: () => {
							setOpen((value) => !value)
						},
					},
					h('span', { className: 'dsh-changelog__title' }, t('changelog')),
					h(
						'svg',
						{
							className: 'dsh-changelog__chevron',
							width: 14,
							height: 14,
							viewBox: '0 0 24 24',
							fill: 'none',
							stroke: 'currentColor',
							strokeWidth: 2,
							strokeLinecap: 'round',
							strokeLinejoin: 'round',
							'aria-hidden': 'true',
						},
						h('path', { d: 'm6 9.5 6 6 6-6' }),
					),
				),
				open
					? h(
							'div',
							{ className: 'dsh-changelog__body' },
							changelogFor(localeId).map((entry, index) =>
								h(
									'article',
									{ key: String(index), className: 'dsh-changelog__entry' },
									h(
										'header',
										{ className: 'dsh-changelog__head' },
										h('time', { className: 'dsh-changelog__time' }, entry.time),
										h('span', { className: 'dsh-changelog__pipe', 'aria-hidden': 'true' }, '|'),
										h('span', { className: 'dsh-changelog__name' }, entry.title),
									),
									h(
										'div',
										{ className: 'dsh-changelog__lines' },
										entry.lines.map((line, lineIndex) =>
											h('p', { key: String(lineIndex), className: 'dsh-changelog__line' }, line),
										),
									),
								),
							),
						)
					: null,
			)
		}
		//#endregion

		//#region panel list
		/**
		 * Resolve one registration label, accepting the locale-aware form.
		 * @param label - string or thunk.
		 * @returns the label text, or undefined when the label cannot be read.
		 */
		function readLabel(label) {
			if (typeof label !== 'function') return label
			try {
				return label()
			} catch (error) {
				console.warn('[' + PKG + '] a panel label threw', error)
				return undefined
			}
		}

		/**
		 * Snapshot the winning registration of every global panel.
		 * @param ctx - client root context.
		 * @returns the panels in ascending `order`.
		 */
		function readPanels(ctx) {
			const panels = []
			for (const entry of ctx.slots.entriesOfSlot('sidebar.panellist')) {
				const options = entry?.options ?? {}
				if (typeof options.id !== 'string' || options.id === '') continue
				const label = readLabel(options.label)
				panels.push({
					id: options.id,
					label: typeof label === 'string' && label !== '' ? label : options.id,
					order: typeof options.order === 'number' ? options.order : 0,
					component: typeof entry?.component === 'function' ? entry.component : undefined,
				})
			}
			return panels.sort((left, right) => left.order - right.order)
		}

		/**
		 * A minimal observable snapshot store; the rail subscribes through
		 * `useSyncExternalStore`, so registration and locale changes repaint it.
		 * @param initial - first snapshot.
		 * @returns read/write/subscribe handles.
		 */
		function createPanelStore(initial) {
			let value = initial
			const listeners = new Set()
			const same = (next) =>
				value.length === next.length &&
				value.every(
					(item, index) =>
						item.id === next[index].id &&
						item.label === next[index].label &&
						item.order === next[index].order &&
						item.component === next[index].component,
				)
			return {
				read: () => value,
				write(next) {
					if (same(next)) return
					value = next
					for (const listener of [...listeners]) listener()
				},
				subscribe(listener) {
					listeners.add(listener)
					return () => {
						listeners.delete(listener)
					}
				},
			}
		}
		//#endregion

		//#region rail
		/**
		 * The icon rail: the brand mark returns as the "back to conversation"
		 * entry and every global panel becomes one icon button.
		 * @param props - locale seat, the layout's panel-info hook, and the
		 *   navigation callbacks injected by this plugin's registration.
		 * @returns the rail element tree.
		 */
		function IconRail({ t, usePanelInfo, useRailPanels, choosePanel, openConversation }) {
			const info = typeof usePanelInfo === 'function' ? usePanelInfo((value) => value) : null
			const panels = typeof useRailPanels === 'function' ? useRailPanels() : []
			const [hovered, setHovered] = useState(false)
			const activePanelId = info === null || info === undefined ? null : info.activePanelId
			const inConversation = activePanelId === null
			useEffect(() => {
				if (typeof document === 'undefined') return () => {}
				document.documentElement.setAttribute('data-client-front-ui', 'on')
				return () => {
					document.documentElement.removeAttribute('data-client-front-ui')
				}
			}, [])
			const children = [
				h(
					'button',
					{
						key: 'home',
						type: 'button',
						className: 'dsh-plugin-sidebar__button',
						'data-role': 'home',
						'aria-label': t('home'),
						'aria-current': inConversation ? 'page' : undefined,
						title: inConversation ? t('home.current') : t('home'),
						onClick: () => {
							if (!inConversation) openConversation()
						},
						onPointerEnter: () => {
							setHovered(true)
						},
						onPointerLeave: () => {
							setHovered(false)
						},
						onFocus: () => {
							setHovered(true)
						},
						onBlur: () => {
							setHovered(false)
						},
					},
					hovered ? h(HomeIcon, { size: 22 }) : h(BrandArtIcon, { size: 30 }),
				),
			]
			for (const panel of panels) {
				const Icon = PANEL_ICONS[panel.id] || (typeof panel.component === 'function' ? panel.component : GridIcon)
				const active = activePanelId === panel.id
				children.push(
					h(
						'button',
						{
							key: panel.id,
							type: 'button',
							className: 'dsh-plugin-sidebar__button',
							'data-panel': panel.id,
							'data-active': active ? 'true' : undefined,
							'aria-label': panel.label,
							'aria-current': active ? 'page' : undefined,
							title: panel.label,
							onClick: () => {
								choosePanel(panel.id)
							},
						},
						h(Icon, { size: 20, active }),
					),
				)
			}
			return h(
				'div',
				{
					className: 'dsh-plugin-sidebar',
					role: 'navigation',
					'aria-label': t('panels'),
				},
				children,
			)
		}
		//#endregion

		//#region styles
		/**
		 * The shipped sidebar is restyled through slot-outlet anchors
		 * (`[data-slot]`), never through a package's generated class names.
		 * Everything that touches shipped markup is gated by
		 * `html[data-client-front-ui='on']`, which exists only while this plugin
		 * is loaded: disabling it restores the shipped sidebar untouched.
		 */
		const CSS = `
.dsh-plugin-sidebar {
	position: absolute;
	left: 0;
	top: 0;
	bottom: 0;
	width: 56px;
	box-sizing: border-box;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 4px;
	padding: 13px 0 12px;
	pointer-events: none;
	font-family: inherit;
}
html[data-windows-titlebar] .dsh-plugin-sidebar {
	top: var(--dsh-windows-titlebar-height, 40px);
}
html[data-platform='darwin'] .dsh-plugin-sidebar {
	top: 48px;
}
html[data-platform='darwin'] div[data-sidebar-collapsed='true'] .dsh-plugin-sidebar {
	display: none;
}
.dsh-plugin-sidebar__button {
	pointer-events: auto;
	flex: none;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 40px;
	height: 40px;
	margin: 0;
	padding: 0;
	border: 0;
	border-radius: 10px;
	background: transparent;
	color: var(--dsw-alias-label-secondary);
	cursor: pointer;
	-webkit-app-region: no-drag;
	transition: background-color .12s ease, color .12s ease;
}
.dsh-plugin-sidebar__button:hover {
	background: var(--dsw-alias-interactive-bg-hover);
	color: var(--dsw-alias-label-primary);
}
.dsh-plugin-sidebar__button[data-active='true'] {
	background: var(--dsw-alias-interactive-bg-hover);
	color: var(--dsw-alias-label-primary);
}
.dsh-plugin-sidebar__button:focus-visible {
	outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
	outline-offset: -2px;
}
.dsh-plugin-sidebar__button[data-role='home'] + .dsh-plugin-sidebar__button {
	margin-top: 6px;
}
.dsh-plugin-sidebar__button > svg {
	display: block;
}
.dsh-plugin-sidebar__icon {
	display: block;
	background-color: currentColor;
	-webkit-mask-repeat: no-repeat;
	mask-repeat: no-repeat;
	-webkit-mask-size: contain;
	mask-size: contain;
	-webkit-mask-position: center;
	mask-position: center;
}
/* Special case: the brand mark is black by design, not a secondary-coloured
   control glyph. On the dark palette pure black would vanish, so it flips to
   the mark's dark-theme ink there. */
.dsh-plugin-sidebar__icon--brand {
	background-color: #000;
}
[data-ds-dark-theme] .dsh-plugin-sidebar__icon--brand {
	background-color: #fff;
}

/* ── Account launcher at the rail's foot ──────────────────────────────────
   The shipped sidebar foot draws the account menu: the avatar plus the name
   when signed in, a "more" row when signed out. It moves into the rail as one
   round button — the avatar when signed in, a person glyph when signed out —
   and keeps the shipped menu, its items and their handlers untouched; only the
   trigger's place and shape change. */
html[data-client-front-ui='on'] {
	--dsh-person-mask: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjEuOCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48Y2lyY2xlIGN4PSIxMiIgY3k9IjguNiIgcj0iMy43Ii8+PHBhdGggZD0iTTQuOCAyMC4zYzAtMy41IDMuMi02LjIgNy4yLTYuMnM3LjIgMi43IDcuMiA2LjIiLz48L3N2Zz4K");
}
html[data-client-front-ui='on'] [data-slot='sidebar.settings'] button[aria-haspopup='menu'] {
	position: fixed;
	left: 8px;
	bottom: 12px;
	z-index: 30;
	box-sizing: border-box;
	width: 40px;
	height: 40px;
	padding: 0;
	gap: 0;
	justify-content: center;
	border: 0;
	border-radius: 50%;
	background: transparent;
	color: var(--dsw-alias-label-secondary);
	cursor: pointer;
	-webkit-app-region: no-drag;
	transition: background-color .12s ease, color .12s ease;
}
html[data-client-front-ui='on'] [data-slot='sidebar.settings'] button[aria-haspopup='menu']:hover,
html[data-client-front-ui='on'] [data-slot='sidebar.settings'] button[aria-haspopup='menu'][aria-expanded='true'] {
	background: var(--dsw-alias-interactive-bg-hover);
	color: var(--dsw-alias-label-primary);
}
html[data-client-front-ui='on'] [data-slot='sidebar.settings'] button[aria-haspopup='menu']:focus-visible {
	outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
	outline-offset: 2px;
}
/* The account name never belongs in the rail. */
html[data-client-front-ui='on'] [data-slot='sidebar.settings'] button[aria-haspopup='menu'] > span:not([data-avatar-status]) {
	display: none;
}
/* Signed in: the shipped avatar image, drawn 28px inside the 40px button. */
html[data-client-front-ui='on'] [data-slot='sidebar.settings'] button[aria-haspopup='menu'] > span[data-avatar-status] {
	width: 28px;
	height: 28px;
}
/* Signed out: the shipped "more" ellipsis becomes the person glyph. */
html[data-client-front-ui='on'] [data-slot='sidebar.settings'] button[aria-haspopup='menu'][data-signed-out='true'] > svg {
	display: none;
}
html[data-client-front-ui='on'] [data-slot='sidebar.settings'] button[aria-haspopup='menu'][data-signed-out='true']::before {
	content: '';
	width: 24px;
	height: 24px;
	background-color: currentColor;
	-webkit-mask: var(--dsh-person-mask) center / contain no-repeat;
	mask: var(--dsh-person-mask) center / contain no-repeat;
}
/* The seat it leaves behind collapses, so the session list keeps its height. */
html[data-client-front-ui='on'] [data-slot='sidebar.settings'] > * {
	min-height: 0;
}
/* Keep the launcher alive when the column is collapsed: the shipped shell
   hides its whole foot area in that state. */
html[data-client-front-ui='on'] [data-sidebar-collapsed='true'] div:has(> div > [data-slot='sidebar.settings']) {
	display: flex !important;
}

html[data-client-front-ui='on'] div:has(> [data-shell-overlay]) [data-slot='sidebar'] nav:has([data-slot='sidebar.panellist']) {
	display: none !important;
}
html[data-client-front-ui='on'] div:has(> [data-shell-overlay]) [data-slot='sidebar'] > * > div:has([data-slot='sidebar.brand.mark'], [data-slot='sidebar.brand.name']) > *:has([data-slot='sidebar.brand.mark'], [data-slot='sidebar.brand.name']) {
	display: none !important;
}
html[data-client-front-ui='on'] div:has(> [data-shell-overlay]) [data-slot='sidebar'] > * > div:has([data-slot='sidebar.brand.mark'], [data-slot='sidebar.brand.name']) {
	height: 0 !important;
	min-height: 0 !important;
	margin: 0 !important;
	padding: 0 !important;
	overflow: visible !important;
}
html:not([data-windows-titlebar])[data-client-front-ui='on'] div:has(> [data-shell-overlay]) [data-slot='sidebar'] > * > div:has([data-slot='sidebar.brand.mark'], [data-slot='sidebar.brand.name']) {
	display: none !important;
}
html[data-client-front-ui='on'] div:has(> [data-shell-overlay]) [data-slot='sidebar'] > * {
	padding-left: 68px;
}

/* ── Changelog fold on this bundle's detail page ───────────────────────── */
.dsh-changelog {
	border: 1px solid var(--dsw-alias-border-l1);
	border-radius: var(--dsw-radius-md, 8px);
	background: var(--dsw-alias-bg-layer-1);
	overflow: hidden;
}
.dsh-changelog__toggle {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	width: 100%;
	margin: 0;
	padding: 10px 12px;
	border: 0;
	background: transparent;
	color: var(--dsw-alias-label-primary);
	font: inherit;
	font-size: 14px;
	font-weight: 500;
	line-height: 22px;
	text-align: left;
	cursor: pointer;
}
.dsh-changelog__toggle:hover {
	background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-changelog__toggle:focus-visible {
	outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
	outline-offset: -2px;
}
.dsh-changelog__title {
	min-width: 0;
}
.dsh-changelog__chevron {
	flex: none;
	color: var(--dsw-alias-label-secondary);
	transition: transform .15s ease;
}
.dsh-changelog[data-open='true'] .dsh-changelog__chevron {
	transform: rotate(180deg);
}
.dsh-changelog__body {
	display: flex;
	flex-direction: column;
	gap: 14px;
	padding: 12px;
	border-top: 1px solid var(--dsw-alias-border-l1);
}
.dsh-changelog__entry {
	display: flex;
	flex-direction: column;
	gap: 4px;
}
.dsh-changelog__head {
	display: flex;
	align-items: baseline;
	gap: 6px;
	flex-wrap: wrap;
	font-size: 13px;
	font-weight: 500;
	line-height: 20px;
	color: var(--dsw-alias-label-primary);
}
.dsh-changelog__pipe {
	color: var(--dsw-alias-label-secondary);
	font-weight: 400;
}
.dsh-changelog__time {
	color: var(--dsw-alias-label-secondary);
	font-size: 12px;
	font-weight: 500;
	font-variant-numeric: tabular-nums;
}
.dsh-changelog__lines {
	display: flex;
	flex-direction: column;
	gap: 2px;
}
.dsh-changelog__line {
	margin: 0;
	font-size: 13px;
	line-height: 20px;
	color: var(--dsw-alias-label-secondary);
}
@media (prefers-reduced-motion: reduce) {
	.dsh-changelog__chevron {
		transition: none;
	}
}
`

		/**
		 * Install the stylesheet once; the returned cleanup removes this
		 * plugin's tag (a tag left by another generation is left alone).
		 * @param css - stylesheet text.
		 * @returns the disposer.
		 */
		function installStyle(css) {
			if (typeof document === 'undefined') return () => {}
			const selector = 'style[data-plugin-css=' + JSON.stringify(CSS_TAG) + ']'
			if (document.querySelector(selector) !== null) return () => {}
			const tag = document.createElement('style')
			tag.dataset.plugin = PKG
			tag.dataset.pluginCss = CSS_TAG
			tag.textContent = css
			document.head.appendChild(tag)
			return () => {
				tag.remove()
			}
		}
		//#endregion

		/** Services this plugin needs before it can contribute the rail. */
		const inject = ['slots', 'locale', 'layout']

		/**
		 * Client plugin body: dictionaries, the stylesheet, the panel snapshot,
		 * and the rail registration in the frame's overlay layer.
		 * @param ctx - client root context.
		 */
		function apply(ctx, hooks) {
			const mountSlot = (slot, callback) => {
				const dispose = ctx.slots.inject(slot, callback)
				if (hooks && typeof hooks.track === 'function') hooks.track(slot, callback, dispose)
				return dispose
			}
			ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'plugin-sidebar: dictionaries')

			ctx.effect(() => installStyle(CSS), 'plugin-sidebar: stylesheet')

			const store = createPanelStore([])
			const useRailPanels = () => useSyncExternalStore(store.subscribe, store.read, store.read)

			ctx.effect(() => {
				const sync = () => {
					try {
						store.write(readPanels(ctx))
					} catch (error) {
						console.warn('[' + PKG + '] could not read the global panel list', error)
					}
				}
				const offSlots = ctx.slots.subscribe('sidebar.panellist', sync)
				const offLocale = ctx.locale.subscribe(sync)
				sync()
				return () => {
					offSlots()
					offLocale()
				}
			}, 'plugin-sidebar: panel entries')

			const choosePanel = (id) => {
				try {
					ctx.get('layout').selectPanel(id)
				} catch (error) {
					console.warn('[' + PKG + '] could not open the panel "' + id + '"', error)
				}
			}
			const openConversation = () => {
				try {
					ctx.get('layout').selectPanel(null)
				} catch (error) {
					console.warn('[' + PKG + '] could not return to the conversation', error)
				}
			}

			const subscribeLocale = (listener) => ctx.locale.subscribe(listener)
			const readLocale = () => ctx.locale.getLocale()
			const useActiveLocale = () => {
				const snapshot = useSyncExternalStore(subscribeLocale, readLocale, readLocale)
				return snapshot === null || snapshot === undefined ? '' : snapshot.active
			}

			mountSlot('shell.overlay', () =>
				ctx.slots.register(
					{
						name: 'shell.overlay',
						id: 'client-front-ui-rail',
						order: 40,
						locale: NS,
						inject: () => ({ useRailPanels, choosePanel, openConversation }),
					},
					IconRail,
				),
			)
		}

		return { inject, apply }
    }

    /** Module: createSidebarModule. */
    function createSidebarModule(require) {
    const React = require('react')
    const h = React.createElement
    const { useState, useEffect, useMemo, useRef, useCallback } = React

    const NS = 'workbenchSidebar'
    const PANEL_ID = 'session-sidebar-extended'
    const RECENT_LIMIT = 4
    const GROUP_LIMIT = 5

    //#region styles
    const CSS = `
.dswb-root{--dswb-fg:var(--dsw-alias-label-primary,#1f2329);--dswb-fg-2:var(--dsw-alias-label-secondary,#5c6470);--dswb-fg-3:var(--dsw-alias-label-tertiary,#8a919c);--dswb-accent:var(--dsw-alias-label-link,#2f6feb);--dswb-hover:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12));--dswb-active:var(--dsw-alias-interactive-bg-active,rgba(127,127,127,.18));--dswb-line:var(--dsw-alias-border-l2,rgba(127,127,127,.22));--dswb-bg:var(--dsw-specific-sidebar-fill,#f7f7f8);display:flex;flex-direction:column;min-height:0;height:100%;font-size:13.5px;color:var(--dswb-fg)}
.dswb-root *{box-sizing:border-box}
.dswb-scroll{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;padding:0 2px 8px}
.dswb-new{display:flex;align-items:center;gap:8px;width:100%;height:32px;margin:2px 0 4px;padding:0 8px;border:0;border-radius:var(--dsw-radius-sm,6px);background:transparent;color:var(--dswb-fg);font:inherit;cursor:pointer;text-align:left}
.dswb-new:hover{background:var(--dswb-hover)}
.dswb-plus{display:inline-flex;width:16px;height:16px;align-items:center;justify-content:center;color:var(--dswb-fg-2);font-size:16px;line-height:1}
.dswb-section{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:6px;height:30px;margin-top:8px;padding:0 6px;border-radius:var(--dsw-radius-sm,6px);background-color:var(--dswb-bg);cursor:pointer;user-select:none}
.dswb-section:hover{background-image:linear-gradient(var(--dswb-hover),var(--dswb-hover))}
.dswb-chev{width:14px;display:inline-flex;align-items:center;justify-content:center;color:var(--dswb-fg-3);transition:transform .12s ease}
.dswb-chev.open{transform:rotate(90deg)}
.dswb-slabel{flex:1;min-width:0;font-size:13px;font-weight:600;color:var(--dswb-fg-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dswb-count{font-size:11px;color:var(--dswb-fg-3);opacity:.8}
.dswb-secbtn{display:inline-flex;align-items:center;justify-content:center;height:22px;min-width:22px;padding:0 4px;border:0;border-radius:5px;background:transparent;color:var(--dswb-fg-3);cursor:pointer;font:inherit;font-size:11.5px;line-height:1}
.dswb-secbtn:hover{background:var(--dswb-active);color:var(--dswb-fg)}
.dswb-grouphead{position:sticky;top:30px;z-index:2;display:flex;align-items:center;gap:6px;height:30px;padding:0 6px;border-radius:var(--dsw-radius-sm,6px);background:linear-gradient(to bottom,var(--dswb-bg) 88%,transparent);color:var(--dswb-fg-2);cursor:pointer;user-select:none}
.dswb-grouphead:hover{background-image:linear-gradient(var(--dswb-hover),var(--dswb-hover)),linear-gradient(to bottom,var(--dswb-bg) 88%,transparent);color:var(--dswb-fg)}
.dswb-folder{width:16px;height:16px;flex:none;display:inline-flex;align-items:center;justify-content:center;color:var(--dswb-fg-3)}
.dswb-gfolder.is-running{color:var(--dswb-accent)}
.dswb-gchev{display:none;width:14px;height:16px;flex:none;align-items:center;justify-content:center;color:var(--dswb-fg-3)}
.dswb-grouphead:hover .dswb-gfolder{display:none}
.dswb-grouphead:hover .dswb-gchev{display:inline-flex}
.dswb-grouphead.is-dragging{background:var(--dswb-bg);box-shadow:0 8px 22px rgba(0,0,0,.18),0 1px 3px rgba(0,0,0,.12);transform:scale(1.01);cursor:grabbing;z-index:6}
.dswb-grouphead.is-over{box-shadow:inset 0 2px 0 var(--dswb-accent)}
.dswb-drop-line{height:2px;margin:1px 6px;border-radius:2px;background:var(--dswb-accent);opacity:.9}
.dswb-page{box-sizing:border-box;height:100%;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:32px;padding:0 clamp(24px,4vw,48px) 48px;color:var(--dsw-alias-label-primary,#1f2329)}
.dswb-page>*{width:100%;max-width:960px}
.dswb-page-head{padding-top:28px;display:flex;flex-direction:column;gap:4px}
.dswb-page-title{margin:0;font-size:20px;font-weight:500;line-height:28px}
.dswb-page-intro{margin:0;font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary,#61666d)}
.dswb-group{display:flex;flex-direction:column;gap:8px}
.dswb-group-head{display:flex;align-items:center;gap:8px}
.dswb-group-title{margin:0;font-size:14px;font-weight:500;line-height:22px}
.dswb-cards{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:2px}
.dswb-card{border-radius:var(--dsw-radius-xl,12px);margin:0 -8px}
.dswb-card-head{display:flex;align-items:flex-start;gap:14px;padding:8px}
.dswb-card-main{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1}
.dswb-card-title{margin:0;font-size:14px;font-weight:500;line-height:20px}
.dswb-card-desc{margin:0;font-size:13px;line-height:18px;color:var(--dsw-alias-label-tertiary,#8a919c)}
.dswb-card.is-switch{cursor:pointer}
.dswb-card.is-switch:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}
.dswb-card.is-switch .dswb-card-head{align-items:center;gap:10px}
.dswb-switch{width:16px;height:16px;margin:0;flex:none;accent-color:var(--dsw-alias-state-business-primary,#2f6bfe)}
.dswb-group-toggle{display:flex;align-items:center;gap:6px;padding:0;border:0;background:transparent;color:inherit;font:inherit;cursor:pointer;text-align:left}
.dswb-group-toggle:focus-visible{outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-business-primary,#2f6bfe) 18%,transparent);border-radius:6px}
.dswb-caret{display:inline-flex;color:var(--dsw-alias-label-tertiary,#8a919c);transition:transform .12s ease}
.dswb-caret.open{transform:rotate(90deg)}
.dswb-log-head{display:flex;align-items:baseline;gap:6px;color:var(--dsw-alias-label-primary,#1f2329);font-size:14px;font-weight:500;line-height:20px}
.dswb-log-time{font-weight:400;color:var(--dsw-alias-label-tertiary,#8a919c);font-size:12px;font-variant-numeric:tabular-nums}
.dswb-log-dash{font-weight:400;color:var(--dsw-alias-label-tertiary,#8a919c);font-size:12px}
.dswb-log-items{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:2px}
.dswb-log-items li{font-size:13px;line-height:18px;color:var(--dsw-alias-label-tertiary,#8a919c)}
.dswb-grouphead.is-holding{cursor:grabbing}
.dswb-grouptitle{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13.5px;font-weight:400;color:var(--dswb-fg)}
.dswb-row{display:flex;align-items:center;gap:6px;width:100%;height:28px;padding:0 6px;border:0;border-radius:var(--dsw-radius-sm,6px);background:transparent;color:var(--dswb-fg-2);font:inherit;cursor:pointer;text-align:left}
.dswb-lead{width:16px;height:16px;flex:none;display:inline-flex;align-items:center;justify-content:center}
.dswb-dot{width:7px;height:7px;border-radius:50%;background:var(--dswb-fg-3)}
.dswb-dot.warn{background:var(--dswb-warn,#d98a00)}
.dswb-dot.done{background:var(--dswb-done,#1f6feb)}
.dswb-spin{width:14px;height:14px;color:var(--dswb-fg-3);animation:dswb-spin .9s linear infinite}
@keyframes dswb-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion: reduce){.dswb-spin{animation-duration:2.4s}}
.dswb-row.nested{padding-left:6px;width:100%;margin-left:0}
.dswb-row:hover{background:var(--dswb-hover);color:var(--dswb-fg)}
.dswb-row.selected{background:var(--dswb-active);color:var(--dswb-fg)}
.dswb-rtitle{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}
.dswb-time{flex:none;font-size:11px;color:var(--dswb-fg-3);font-variant-numeric:tabular-nums}
.dswb-row.nested:hover .dswb-time{display:none}
.dswb-actions{display:none;align-items:center;gap:1px;flex:none}
.dswb-row:hover .dswb-actions{display:inline-flex}
.dswb-pinstatic{display:none;flex:none;align-items:center;color:var(--dswb-fg-3)}
.dswb-row.is-pinned:not(:hover) .dswb-pinstatic{display:inline-flex}
.dswb-iconbtn{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:0;border-radius:5px;background:transparent;color:var(--dswb-fg-3);cursor:pointer}
.dswb-iconbtn:hover{background:var(--dswb-hover);color:var(--dswb-fg)}
.dswb-iconbtn.is-active{color:var(--dswb-fg-2)}
.dswb-hoveronly{display:none}
.dswb-grouphead:hover .dswb-hoveronly,
.dswb-section:hover .dswb-hoveronly{display:inline-flex}
.dswb-tag{flex:none;max-width:96px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1px 5px;border-radius:4px;background:var(--dswb-hover);color:var(--dswb-fg-3);font-size:11px}
.dswb-flash{-webkit-animation:dswb-flash 1.3s ease;animation:dswb-flash 1.3s ease}
@keyframes dswb-flash{0%{background:var(--dswb-active)}60%{background:var(--dswb-active)}100%{background:transparent}}
.dswb-empty{padding:6px 10px;font-size:12px;color:var(--dswb-fg-3)}
.dswb-hovercard{position:fixed;z-index:2147483300;max-width:340px;min-width:200px;padding:10px 12px;border-radius:10px;background:var(--dsw-alias-bg-layer-2,#fff);border:1px solid var(--dswb-line);box-shadow:var(--dsw-elevation-panel,0 8px 28px rgba(0,0,0,.16),0 1px 3px rgba(0,0,0,.08));pointer-events:none;color:var(--dswb-fg)}
.dswb-hc-title{font-size:13px;font-weight:600;margin-bottom:6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dswb-hc-path{font-size:11.5px;color:var(--dswb-fg-2);word-break:break-all;margin-bottom:6px;line-height:1.45}
.dswb-hc-meta{font-size:11.5px;color:var(--dswb-fg-3)}
.dswb-searchrow{display:flex;align-items:center;gap:6px;margin:2px 2px 6px;height:28px;padding:0 8px;border:1px solid var(--dswb-line);border-radius:6px;background:transparent;animation:dswb-search-in .14s ease}
@keyframes dswb-search-in{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.dswb-searchrow input{flex:1;min-width:0;border:0;background:transparent;color:var(--dswb-fg);font:inherit;font-size:12.5px;outline:none}
.dswb-searchhead{cursor:text;overflow:hidden}
.dswb-searchhead input{flex:1;min-width:0;border:0;background:transparent;color:var(--dswb-fg);font:inherit;font-size:12.5px;outline:none;animation:dswb-reveal .18s ease}
@keyframes dswb-reveal{from{clip-path:inset(0 0 0 100%)}to{clip-path:inset(0 0 0 0)}}
.dswb-row.is-archived{opacity:.55}
.dswb-check{margin-left:auto;color:var(--dswb-fg-2);font-size:12px}
.dswb-morerow{position:sticky;bottom:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:8px;height:28px;padding:0 6px 0 28px;background:linear-gradient(to top,var(--dswb-bg) 62%,transparent)}
.dswb-morerow.flat{padding-left:28px}
.dswb-more{padding:0 6px;border:0;border-radius:5px;background:transparent;color:var(--dswb-fg-3);font:inherit;font-size:12px;line-height:22px;cursor:pointer}
.dswb-more:hover{background:var(--dswb-hover);color:var(--dswb-fg)}
.dswb-menu{position:fixed;z-index:2147483000;min-width:244px;padding:6px;border-radius:10px;background:var(--dsw-alias-bg-layer-2,#fff);color:var(--dswb-fg);border:1px solid var(--dswb-line);box-shadow:var(--dsw-elevation-panel,0 8px 28px rgba(0,0,0,.16),0 1px 3px rgba(0,0,0,.08));font-size:13px}
.dswb-menu button{display:flex;align-items:center;gap:10px;width:100%;height:32px;padding:0 10px;border:0;border-radius:6px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.dswb-menu button:hover{background:var(--dswb-hover)}
.dswb-mico{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;flex:none;color:var(--dswb-fg-2)}
.dswb-menu button:hover .dswb-mico{color:var(--dswb-fg)}
.dswb-mlabel{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dswb-mkey{flex:none;color:var(--dswb-fg-3);font-size:11.5px;font-variant-numeric:tabular-nums}
.dswb-tip{position:fixed;transform:translateY(-50%);z-index:2147483400;max-width:360px;padding:5px 9px;border-radius:6px;background:rgba(24,24,27,.92);color:#fff;font-size:11.5px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.2)}
.dswb-menu .dswb-sep{height:1px;margin:4px 6px;background:var(--dswb-line)}
.dswb-menu .dswb-danger{color:var(--dsw-danger,#d33)}
.dswb-scrim{position:fixed;inset:0;z-index:2147482000;background:transparent}
.dswb-modal{position:fixed;z-index:2147482500;left:50%;top:22%;transform:translateX(-50%);width:340px;padding:16px;border-radius:12px;background:var(--dsw-alias-bg-layer-2,#fff);color:var(--dswb-fg);border:1px solid var(--dswb-line);box-shadow:var(--dsw-elevation-panel,0 16px 48px rgba(0,0,0,.22))}
.dswb-modal h2{margin:0 0 10px;font-size:14px;font-weight:600}
.dswb-modal p{margin:0 0 10px;font-size:12.5px;line-height:1.5;color:var(--dswb-fg-2)}
.dswb-modal input{width:100%;height:32px;padding:0 8px;border:1px solid var(--dswb-line);border-radius:6px;background:transparent;color:inherit;font:inherit;margin-bottom:12px}
.dswb-modalfoot{display:flex;justify-content:flex-end;gap:8px}
.dswb-btn{height:28px;padding:0 12px;border:1px solid var(--dswb-line);border-radius:6px;background:transparent;color:inherit;font:inherit;cursor:pointer}
.dswb-btn.primary{background:var(--dsw-alias-button-primary-bg,#1f6feb);border-color:transparent;color:#fff}
.dswb-btn.danger{background:var(--dsw-danger,#d33);border-color:transparent;color:#fff}
.dswb-toast{position:fixed;left:50%;bottom:36px;transform:translateX(-50%);z-index:2147483600;display:flex;align-items:center;gap:10px;padding:8px 14px;border-radius:9px;background:rgba(24,24,27,.92);color:#fff;font-size:12.5px;box-shadow:0 6px 20px rgba(0,0,0,.25)}
.dswb-toastaction{padding:0;border:0;background:transparent;color:#8ab4ff;font:inherit;font-size:12.5px;cursor:pointer}
.dswb-toastaction:hover{text-decoration:underline}
.dswb-rail{display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 0}
.dswb-rail button{width:34px;height:34px;border:0;border-radius:8px;background:transparent;color:var(--dswb-fg-3);cursor:pointer;font-size:16px;display:inline-flex;align-items:center;justify-content:center}
.dswb-rail button:hover{background:var(--dswb-hover);color:var(--dswb-fg)}
.dswb-wschip{display:inline-flex;align-items:center;gap:2px;height:24px;max-width:190px;padding:0 4px 0 8px;border:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.28));border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary,#5c6470);font:inherit;font-size:12px;cursor:pointer}
.dswb-chattab{display:inline-flex;align-items:center;height:26px;padding:0 8px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary,#5c6470);font:inherit;font-size:12.5px;line-height:1;cursor:pointer}
.dswb-chattab:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12));color:var(--dsw-alias-label-primary,#1f2329)}
.dswb-wschip:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12));color:var(--dsw-alias-label-primary,#1f2329)}
.dswb-wschip.is-empty{color:var(--dsw-alias-label-tertiary,#8a919c);border-style:dashed}
.dswb-wschip .dswb-wsname{max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dswb-wschip .dswb-wsicobtn{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;padding:0;border:0;border-radius:4px;background:transparent;color:inherit;cursor:pointer}
.dswb-wschip .dswb-wsicobtn:hover{background:var(--dsw-alias-interactive-bg-active,rgba(127,127,127,.2));color:var(--dsw-alias-label-primary,#1f2329)}
.dswb-wsmenu{position:fixed;z-index:2147483000;min-width:210px;max-height:320px;overflow-y:auto;padding:6px;border-radius:10px;background:var(--dsw-alias-bg-layer-2,#fff);color:var(--dsw-alias-label-primary,#1f2329);border:1px solid var(--dsw-alias-border-l2,rgba(127,127,127,.22));box-shadow:var(--dsw-elevation-panel,0 8px 28px rgba(0,0,0,.16),0 1px 3px rgba(0,0,0,.08));font-size:13px}
.dswb-wsmenu button{display:flex;align-items:center;gap:8px;width:100%;height:30px;padding:0 8px;border:0;border-radius:6px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.dswb-wsmenu button:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(127,127,127,.12))}
.dswb-wsmenu .dswb-sep{height:1px;margin:4px 6px;background:var(--dsw-alias-border-l2,rgba(127,127,127,.22))}
.dswb-wsmenu .dswb-wscur{margin-left:auto;color:var(--dsw-alias-label-tertiary,#8a919c);font-size:11px}
`
    const CSS_TAG = 'dsh-session-sidebar-extended/browse.css'
    if (typeof document !== 'undefined' && document.querySelector('style[data-plugin-css="' + CSS_TAG + '"]') === null) {
      const tag = document.createElement('style')
      tag.dataset.plugin = 'dsh-session-sidebar-extended'
      tag.dataset.pluginCss = CSS_TAG
      tag.textContent = CSS
      document.head.appendChild(tag)
    }
    //#endregion

    const zh = {
      'newSession': '新会话',
      'newSessionInWorkspace': '在此工作区新建会话',
      'recent': '最近',
      'workspaces': '工作区',
      'chat': '聊天',
      'more': '更多操作',
      'addWorkspace': '新建工作区',
      'sortRecent': '按最近更新',
      'sortManual': '手动排序',
      'expand': '展开',
      'showLess': '收起',
      'expandRest': '展开其余 {n} 个会话',
      'openSession': '打开',
      'openFolder': '打开文件夹位置',
      'rename': '重命名',
      'deleteWorkspace': '删除工作区',
      'deleteWorkspaceTitle': '删除工作区？',
      'deleteWorkspaceBody': '只会移除工作区登记，其中的会话会保留并归入“聊天”。',
      'pin': '置顶',
      'unpin': '取消置顶',
      'fork': '分叉会话',
      'archive': '归档会话',
      'unarchive': '取消归档',
      'sessionArchived': '会话已归档',
      'undo': '撤销',
      'copySessionId': '复制会话 ID',
      'openFolderFailed': '打开文件夹失败',
      'cancel': '取消',
      'confirm': '确定',
      'delete': '删除',
      'copied': '已复制',
      'copyFailed': '复制失败',
      'empty': '暂无会话',
      'loading': '正在加载…',
      'justNow': '刚刚',
      'minutesAgo': '{n} 分钟前',
      'hoursAgo': '{n} 小时前',
      'daysAgo': '{n} 天前',
      'untitled': '未命名',
      'noWorkspace': '无工作区',
      'clearWorkspace': '取消工作区，改为聊天',
      'pickFolder': '从文件夹选择…',
      'newChat': '新建聊天',
      'setChatWorkspace': '设置聊天工作区目录',
      'switchToChat': '切到聊天（聊天工作区）',
      'chatWorkspaceUnset': '当前还没有设置聊天工作区目录',
      'chatWorkspaceFailed': '聊天工作区初始化失败',
      'chatWorkspacePending': '聊天工作区尚未就绪：重启 DSH 后会自动创建 ~/.dsh/chats',
      'createdAt': '创建于 {time}',
      'archivedNotOpenable': '已归档的会话需先取消归档',
      'viewOptions': '详情',
      'searchSessions': '搜索会话',
      'closeSearch': '关闭搜索',
      'sortManual': '手动排序',
      'sortRecent': '最近更新',
      'filterArchivedHidden': '隐藏已归档',
      'filterArchivedAll': '全部对话（显示已归档）',
      'filterArchivedOnly': '仅显示已归档',
      'noMatches': '没有匹配的会话',
      'featureTitle': '功能开关',
      'featureRecent': '显示「最近」段',
      'featureChat': '显示「聊天」段',
      'featureSearch': '工作区搜索',
      'featureViewOptions': '详情（排序 / 筛选）',
      'featureHoverCard': '悬停信息卡',
      'featureDragSort': '手动排序可拖动',
      'featureChatWorkspace': '聊天工作区（自定义聊天目录）',
      'featureComposerChatSwitch': '输入框「聊天」切换按钮',
      'changelog': '更新日志',
      'panelLabel': '会话侧栏拓展',
      'panelSectionFeatures': '说明',
      'panelIntro': '把官方的会话侧栏分成「最近 / 工作区 / 聊天」三段：最近做索引，工作区按活跃度排序，没有项目的会话归到聊天。',
      'panelCardRecent': '最近',
      'panelCardRecentText': '跨工作区的最近会话，默认 4 条；点击跳转会话，并在左侧展开、滚动到对应位置。',
      'panelCardWorkspace': '工作区',
      'panelCardWorkspaceText': '分组按组内最近活动排序，组内默认 5 条、分批展开；支持右键菜单、搜索、筛选与长按拖拽排序。',
      'panelCardChat': '聊天',
      'panelCardChatText': '不属于任何工作区的会话，统一落在聊天工作区（默认 ~/.dsh/chats），可单独改目录。',
    }
    const en = {
      'newSession': 'New Session',
      'newSessionInWorkspace': 'New session in this workspace',
      'recent': 'Recent',
      'workspaces': 'Workspaces',
      'chat': 'Chats',
      'more': 'More actions',
      'addWorkspace': 'New workspace',
      'sortRecent': 'Last updated',
      'sortManual': 'Manual order',
      'expand': 'More',
      'showLess': 'Less',
      'expandRest': 'Show {n} more',
      'openSession': 'Open',
      'openFolder': 'Open folder location',
      'rename': 'Rename',
      'deleteWorkspace': 'Delete workspace',
      'deleteWorkspaceTitle': 'Delete workspace?',
      'deleteWorkspaceBody': 'Only the registration is removed; its sessions are kept under Chats.',
      'pin': 'Pin to top',
      'unpin': 'Unpin',
      'fork': 'Fork session',
      'archive': 'Archive session',
      'unarchive': 'Unarchive',
      'sessionArchived': 'Session archived',
      'undo': 'Undo',
      'copySessionId': 'Copy session ID',
      'openFolderFailed': 'Could not open the folder',
      'cancel': 'Cancel',
      'confirm': 'Confirm',
      'delete': 'Delete',
      'copied': 'Copied',
      'copyFailed': 'Copy failed',
      'empty': 'No sessions yet',
      'loading': 'Loading…',
      'justNow': 'just now',
      'minutesAgo': '{n} min ago',
      'hoursAgo': '{n} h ago',
      'daysAgo': '{n} d ago',
      'untitled': 'Untitled',
      'noWorkspace': 'No workspace',
      'clearWorkspace': 'Clear workspace (chat)',
      'pickFolder': 'Choose a folder…',
      'newChat': 'New chat',
      'setChatWorkspace': 'Set chat workspace folder',
      'switchToChat': 'Switch to chat (chat workspace)',
      'chatWorkspaceUnset': 'No chat workspace folder yet',
      'chatWorkspaceFailed': 'Could not initialize the chat workspace',
      'chatWorkspacePending': 'Chat workspace is not ready yet: restart DSH to create ~/.dsh/chats',
      'createdAt': 'Created {time}',
      'archivedNotOpenable': 'Unarchive this session before opening it',
      'viewOptions': 'View options',
      'searchSessions': 'Search sessions',
      'closeSearch': 'Close search',
      'sortManual': 'Manual order',
      'sortRecent': 'Last updated',
      'filterArchivedHidden': 'Hide archived',
      'filterArchivedAll': 'All conversations (show archived)',
      'filterArchivedOnly': 'Archived only',
      'noMatches': 'No matching sessions',
      'featureTitle': 'Features',
      'featureRecent': 'Show the Recent section',
      'featureChat': 'Show the Chat section',
      'featureSearch': 'Workspace search',
      'featureViewOptions': 'View options (sort / filter)',
      'featureHoverCard': 'Hover card',
      'featureDragSort': 'Drag to reorder in manual mode',
      'featureChatWorkspace': 'Chat workspace (custom chat folder)',
      'featureComposerChatSwitch': 'Composer “Chat” switch button',
      'changelog': 'Changelog',
      'panelLabel': 'Session Sidebar Extended',
      'panelSectionFeatures': 'Overview',
      'panelIntro': 'Splits the official session sidebar into Recent / Workspaces / Chats: Recent works as an index, workspaces sort by activity, and sessions without a project land in Chat.',
      'panelCardRecent': 'Recent',
      'panelCardRecentText': 'The latest sessions across workspaces, 4 by default. Clicking jumps to the session and reveals it in the sidebar.',
      'panelCardWorkspace': 'Workspaces',
      'panelCardWorkspaceText': 'Groups sort by their latest activity, 5 rows each with paged expansion. Context menus, search, filters and long-press drag reordering.',
      'panelCardChat': 'Chats',
      'panelCardChatText': 'Sessions outside every workspace live in the chat workspace (~/.dsh/chats by default), whose folder can be changed.',
    }

    const storage = {
      read(key, fallback) {
        try {
          const raw = window.localStorage.getItem(key)
          return raw === null ? fallback : JSON.parse(raw)
        } catch {
          return fallback
        }
      },
      write(key, value) {
        try {
          window.localStorage.setItem(key, JSON.stringify(value))
        } catch {
          /* storage may be unavailable; state stays in memory */
        }
      },
    }

    function useStored(key, fallback) {
      const [value, setValue] = useState(() => storage.read(key, fallback))
      const update = useCallback((next) => {
        setValue((prev) => {
          const resolved = typeof next === 'function' ? next(prev) : next
          storage.write(key, resolved)
          return resolved
        })
      }, [key])
      return [value, update]
    }

    /** Anchor a portaled picker at a viewport point (context-menu origin). */
    function pointAnchor(x, y) {
      return {
        current: {
          getBoundingClientRect: () => ({ left: x, top: y, right: x, bottom: y, width: 0, height: 0 }),
        },
      }
    }

    const FEATURE_DEFAULTS = {
      recent: true,
      chat: true,
      search: true,
      viewOptions: true,
      hoverCard: true,
      dragSort: true,
      composerChatSwitch: true,
      chatWorkspace: true,
    }

    let featureCache = null
    const featureListeners = new Set()

    function readFeatures() {
      if (featureCache !== null) return featureCache
      const stored = storage.read('dswb.features.v1', {})
      const merged = { ...FEATURE_DEFAULTS }
      if (stored && typeof stored === 'object') {
        for (const key of Object.keys(FEATURE_DEFAULTS)) {
          if (typeof stored[key] === 'boolean') merged[key] = stored[key]
        }
      }
      featureCache = merged
      return merged
    }

    function writeFeatures(next) {
      featureCache = { ...FEATURE_DEFAULTS, ...next }
      storage.write('dswb.features.v1', featureCache)
      for (const listener of featureListeners) listener(featureCache)
    }

    function useFeatures() {
      const [value, setValue] = useState(readFeatures)
      useEffect(() => {
        featureListeners.add(setValue)
        return () => featureListeners.delete(setValue)
      }, [])
      return value
    }

    /** Newest first. */
    const CHANGELOG = [
      {
        version: '0.2.3',
        time: '2026-11-23 21:25',
        title: '独立设置页',
        items: [
          '新增「会话侧栏拓展」独立配置页，支持侧栏图标直达',
          '调整侧栏图标样式，优化页面滚动体验',
        ],
      },
      {
        version: '0.2.0',
        time: '2026-11-23 19:57',
        title: '更名与功能开关',
        items: [
          '更名为「会话侧栏拓展 / Session Sidebar Extended」',
          '新增各模块独立开关（最近、搜索、拖拽、悬停卡等），支持关联项自动隐藏',
        ],
      },
      {
        version: '0.1.8',
        time: '2026-11-23 19:27',
        title: '拖拽与悬停卡片',
        items: [
          '支持长按拖拽手动排序，修复拖动抖动',
          '新增工作区悬停卡片，展示路径与创建时间',
        ],
      },
      {
        version: '0.1.7',
        time: '2026-11-23 19:10',
        title: '搜索与筛选',
        items: [
          '搜索框改为标题行内展开，修复列表跳动',
          '支持切换排序方式及筛选已归档会话',
        ],
      },
      {
        version: '0.1.0',
        time: '2026-11-23 15:24',
        title: '首个版本',
        items: [
          '侧栏改为「最近 / 工作区 / 聊天」三段式布局，支持分批展开与定位联动',
          '无项目对话默认归入 ~/.dsh/chats',
          '菜单与图标对齐原生样式',
        ],
      },
    ]

    /** Collapsible changelog block for the bundle page. */
    function ChangelogSection(props) {
      const { t: translate } = props
      const t = typeof translate === 'function' ? translate : (key) => key
      const [open, setOpen] = useState(false)
      return h('section', { className: 'dswb-group' }, [
        h('div', { key: 'head', className: 'dswb-group-head' }, h('button', {
          key: 'toggle',
          type: 'button',
          className: 'dswb-group-title dswb-group-toggle',
          'aria-expanded': open,
          onClick: () => setOpen((prev) => !prev),
        }, [
          h('span', { key: 'c', className: 'dswb-caret' + (open ? ' open' : ''), 'aria-hidden': true }, '›'),
          h('span', { key: 'l' }, t('changelog')),
        ])),
        open ? h('ul', { key: 'list', className: 'dswb-cards' }, CHANGELOG.map((entry) => h('li', {
          key: entry.version,
          className: 'dswb-card',
        }, h('div', { className: 'dswb-card-head' }, h('div', { className: 'dswb-card-main' }, [
          h('div', { key: 'h', className: 'dswb-log-head' }, [
            h('span', { key: 'tm', className: 'dswb-log-time' }, entry.time),
            h('span', { key: 'sep', className: 'dswb-log-dash' }, '|'),
            h('span', { key: 't' }, entry.title),
          ]),
          h('ul', { key: 'u', className: 'dswb-log-items' }, entry.items.map((line, index) => h('li', { key: index }, line))),
        ]))))) : null,
      ])
    }

    /**
     * Rail glyph for the plugin page. Deliberately simplified for a 20px rail:
     * three bullet rows whose bars shorten as they go down — the sidebar's
     * "recent first" order, with no container and no second colour.
     */
    function PanelIcon({ size = 20, active } = {}) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        xmlns: 'http://www.w3.org/2000/svg',
        'aria-hidden': 'true',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        opacity: active ? 1 : 0.92,
      }, [
        h('circle', { key: 'd1', cx: 5.6, cy: 7.6, r: 1.05, fill: 'currentColor' }),
        h('circle', { key: 'd2', cx: 5.6, cy: 12, r: 1.05, fill: 'currentColor' }),
        h('circle', { key: 'd3', cx: 5.6, cy: 16.4, r: 1.05, fill: 'currentColor' }),
        h('path', { key: 'b1', d: 'M10 7.6h9', stroke: 'currentColor' }),
        h('path', { key: 'b2', d: 'M10 12h6.6', stroke: 'currentColor' }),
        h('path', { key: 'b3', d: 'M10 16.4h4.2', stroke: 'currentColor' }),
      ])
    }

    /** The plugin's own page, opened from the plugin rail. */
    function SidebarPanel(props) {
      const { t: translate } = props
      const t = typeof translate === 'function' ? translate : (key) => key
      const cards = [
        ['panelCardRecent', 'panelCardRecentText'],
        ['panelCardWorkspace', 'panelCardWorkspaceText'],
        ['panelCardChat', 'panelCardChatText'],
      ]
      return h('div', { className: 'dswb-page' }, [
        h('header', { key: 'head', className: 'dswb-page-head' }, [
          h('h1', { key: 't', className: 'dswb-page-title' }, t('panelLabel')),
          h('p', { key: 's', className: 'dswb-page-intro' }, t('panelIntro')),
        ]),
        h('section', { key: 'features', className: 'dswb-group' }, [
          h('h2', { key: 'h', className: 'dswb-group-title' }, t('panelSectionFeatures')),
          h('ul', { key: 'l', className: 'dswb-cards' }, cards.map(([title, body]) => h('li', {
            key: title,
            className: 'dswb-card',
          }, h('div', { className: 'dswb-card-head' }, h('div', { className: 'dswb-card-main' }, [
            h('div', { key: 't', className: 'dswb-card-title' }, t(title)),
            h('div', { key: 'b', className: 'dswb-card-desc' }, t(body)),
          ]))))),
        ]),
        h(FeatureSettings, { key: 'settings', t }),
      ])
    }

    /** Per-feature switches rendered on the bundle's page in Settings → Plugins. */
    function FeatureSettings(props) {
      const { t: translate } = props
      const t = typeof translate === 'function' ? translate : (key) => key
      const features = useFeatures()
      const rows = [
        ['recent', t('featureRecent')],
        ['chat', t('featureChat')],
        ['search', t('featureSearch')],
        ['viewOptions', t('featureViewOptions')],
        ['hoverCard', t('featureHoverCard')],
        ['dragSort', t('featureDragSort')],
        ['chatWorkspace', t('featureChatWorkspace')],
        ['composerChatSwitch', t('featureComposerChatSwitch')],
      ]
      return h(React.Fragment, null, [
        h('section', { key: 'settings', className: 'dswb-group' }, [
          h('h2', { key: 'h', className: 'dswb-group-title' }, t('featureTitle')),
          h('ul', { key: 'l', className: 'dswb-cards' }, rows.map(([key, label]) => h('li', {
            key,
            className: 'dswb-card is-switch',
          }, h('label', { className: 'dswb-card-head' }, [
            h('input', {
              key: 'c',
              type: 'checkbox',
              className: 'dswb-switch',
              checked: features[key] !== false,
              onChange: (event) => {
                writeFeatures({ ...features, [key]: event.target.checked })
              },
            }),
            h('div', { key: 'm', className: 'dswb-card-main' }, h('div', { key: 't', className: 'dswb-card-title' }, label)),
          ])))),
        ]),
      ])
    }

    function relativeTime(t, timestamp) {
      if (!timestamp) return ''
      const diff = Date.now() - timestamp
      const minutes = Math.round(diff / 60000)
      if (minutes < 1) return t('justNow')
      if (minutes < 60) return t('minutesAgo', { n: minutes })
      const hours = Math.round(minutes / 60)
      if (hours < 24) return t('hoursAgo', { n: hours })
      const days = Math.round(hours / 24)
      if (days < 30) return t('daysAgo', { n: days })
      return new Date(timestamp).toLocaleDateString()
    }

    function basename(path) {
      if (typeof path !== 'string' || path.length === 0) return ''
      const parts = path.split(/[\\/]+/).filter(Boolean)
      return parts.length === 0 ? path : parts[parts.length - 1]
    }

    function formatDateTime(value) {
      const date = value instanceof Date ? value : new Date(value)
      if (Number.isNaN(date.getTime())) return ''
      const pad = (n) => String(n).padStart(2, '0')
      return date.getFullYear() + '年' + (date.getMonth() + 1) + '月' + date.getDate() + '日 ' + pad(date.getHours()) + ':' + pad(date.getMinutes())
    }

    function copyText(text) {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).then(() => true, () => false)
      }
      return Promise.resolve(false)
    }

    /** The shipped sidebar folder glyph, copied from the host icon set. */
    function FolderIcon({ open }) {
      return h('svg', {
        width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none',
        xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1,
      }, open
        ? [
          h('path', { key: 'a', d: 'M12.3994 13.5986H2.04956C1.49728 13.5986 1.04956 13.1509 1.04956 12.5986V3.40137C1.04956 2.84908 1.49728 2.40137 2.04956 2.40137H4.76632C5.01016 2.40137 5.24561 2.49046 5.42836 2.6519L6.94088 3.98799C7.12364 4.14943 7.35908 4.23852 7.60293 4.23852H12.3994C12.9517 4.23852 13.3994 4.68624 13.3994 5.23852V7.16991', stroke: 'currentColor' }),
          h('path', { key: 'b', d: 'M2.55911 7.93683C2.67584 7.49906 3.07229 7.19446 3.52536 7.19446H13.6491C14.3061 7.19446 14.7846 7.81725 14.6153 8.45209L13.4411 12.856C13.3244 13.2938 12.9279 13.5984 12.4748 13.5984H2.35113C1.69411 13.5984 1.21562 12.9756 1.38489 12.3407L2.55911 7.93683Z', stroke: 'currentColor' }),
        ]
        : [
          h('path', { key: 'a', d: 'M1.50439 3.11059C1.50439 2.55831 1.95211 2.1106 2.50439 2.1106H5.43389C5.67773 2.1106 5.91318 2.19969 6.09593 2.36113L7.71649 3.79265C7.89924 3.95409 8.1347 4.04319 8.3785 4.04319H13.4958C14.0481 4.04319 14.4958 4.4909 14.4958 5.04319V12.8894C14.4958 13.4417 14.0481 13.8894 13.4958 13.8894H2.50439C1.95211 13.8894 1.50439 13.4417 1.50439 12.8894V4.04319V3.11059Z', stroke: 'currentColor' }),
          h('path', { key: 'b', d: 'M3.63501 7.66614H12.3647', stroke: 'currentColor' }),
        ])
    }

    function Spinner() {
      return h('svg', {
        className: 'dswb-spin', width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none',
        xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': true,
      }, [
        h('circle', { key: 'track', cx: 8, cy: 8, r: 5.6, stroke: 'currentColor', strokeWidth: 1.6, opacity: 0.25 }),
        h('path', { key: 'arc', d: 'M8 2.4A5.6 5.6 0 0 1 13.6 8', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
      ])
    }

    function IconChevron({ open }) {
      return h('span', { className: 'dswb-chev' + (open ? ' open' : ''), 'aria-hidden': true },
        h('svg', { width: 12, height: 12, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true' },
          h('path', {
            d: 'M5.5 4.5C5.5 4.40714 5.52586 4.31612 5.57467 4.23713C5.62349 4.15815 5.69334 4.09431 5.77639 4.05279C5.85945 4.01126 5.95242 3.99368 6.0449 4.00202C6.13738 4.01036 6.22572 4.04429 6.3 4.1L10.967 7.6C11.0291 7.64657 11.0795 7.70697 11.1142 7.77639C11.1489 7.84582 11.167 7.92238 11.167 8C11.167 8.07762 11.1489 8.15418 11.1142 8.22361C11.0795 8.29303 11.0291 8.35343 10.967 8.4L6.3 11.9C6.22572 11.9557 6.13738 11.9896 6.0449 11.998C5.95242 12.0063 5.85945 11.9887 5.77639 11.9472C5.69334 11.9057 5.62349 11.8419 5.57467 11.7629C5.52586 11.6839 5.5 11.5929 5.5 11.5V4.5Z',
            fill: 'currentColor',
          })))
    }

    function IconSearch() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M6.58727 11.8586C9.55061 11.8586 11.9529 9.45637 11.9529 6.49304C11.9529 3.5297 9.55061 1.12744 6.58727 1.12744C3.62394 1.12744 1.22168 3.5297 1.22168 6.49304C1.22168 9.45637 3.62394 11.8586 6.58727 11.8586Z', stroke: 'currentColor' }),
        h('path', { key: 'b', d: 'M10.2991 10.3933L14.7783 14.8725', stroke: 'currentColor' }),
      ])
    }

    function IconSliders() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M2.3 5h5.85M12.05 5h1.65', stroke: 'currentColor' }),
        h('circle', { key: 'b', cx: 9.95, cy: 5, r: 1.45, stroke: 'currentColor' }),
        h('path', { key: 'c', d: 'M2.3 11h1.65M7.85 11h5.85', stroke: 'currentColor' }),
        h('circle', { key: 'd', cx: 5.75, cy: 11, r: 1.45, stroke: 'currentColor' }),
      ])
    }

    function IconArchive() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M13.5 2.5H2.5C1.94772 2.5 1.5 2.94772 1.5 3.5V4.5C1.5 5.05228 1.94772 5.5 2.5 5.5H13.5C14.0523 5.5 14.5 5.05228 14.5 4.5V3.5C14.5 2.94772 14.0523 2.5 13.5 2.5Z', stroke: 'currentColor' }),
        h('path', { key: 'b', d: 'M2.5 5.5V13.5C2.5 13.7652 2.60536 14.0196 2.79289 14.2071C2.98043 14.3946 3.23478 14.5 3.5 14.5H12.5C12.7652 14.5 13.0196 14.3946 13.2071 14.2071C13.3946 14.0196 13.5 13.7652 13.5 13.5V5.5', stroke: 'currentColor' }),
        h('path', { key: 'c', d: 'M6.5 9.5H9.5', stroke: 'currentColor' }),
      ])
    }

    function IconFlatList() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M6 3.5h7.5M6 8h7.5M6 12.5h7.5', stroke: 'currentColor', strokeLinecap: 'round' }),
        h('path', { key: 'b', d: 'M2.6 3.5h.01M2.6 8h.01M2.6 12.5h.01', stroke: 'currentColor', strokeLinecap: 'round', strokeWidth: 2.2 }),
      ])
    }

    function IconClock() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z', stroke: 'currentColor' }),
        h('path', { key: 'b', d: 'M8 4.31V8.46L11 10.08', stroke: 'currentColor', strokeLinecap: 'round' }),
      ])
    }

    function IconProjectAdd() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M5.54492 2.06738C5.91034 2.06754 6.26318 2.20149 6.53711 2.44336L7.94043 3.68164V4.7998C7.71462 4.74105 7.50367 4.63139 7.32617 4.47461L5.87598 3.19238C5.78477 3.11185 5.66658 3.06754 5.54492 3.06738H2.94922C2.67322 3.06738 2.44946 3.29145 2.44922 3.56738V12.4326C2.44927 12.7087 2.67311 12.9326 2.94922 12.9326H12.9326C13.2086 12.9325 13.4326 12.7086 13.4326 12.4326V8.53613H14.4326V12.4326C14.4326 13.2609 13.7609 13.9325 12.9326 13.9326H2.94922C2.12083 13.9326 1.44927 13.261 1.44922 12.4326V3.56738C1.44946 2.73916 2.12094 2.06738 2.94922 2.06738H5.54492Z', fill: 'currentColor' }),
        h('path', { key: 'b', d: 'M9.75977 4.50208H14.5509', stroke: 'currentColor' }),
        h('path', { key: 'c', d: 'M12.1492 6.89758L12.1492 2.10642', stroke: 'currentColor' }),
      ])
    }

    function IconTrash() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M1.28149 3.88831H14.7187', stroke: 'currentColor' }),
        h('path', { key: 'b', d: 'M5.41602 3.88833V2.47962C5.41602 2.29282 5.52492 2.11366 5.71876 1.98157C5.9126 1.84948 6.17551 1.77527 6.44964 1.77527H9.55053C9.82466 1.77527 10.0876 1.84948 10.2814 1.98157C10.4753 2.11366 10.5842 2.29282 10.5842 2.47962V3.88833', stroke: 'currentColor' }),
        h('path', { key: 'c', d: 'M2.57349 3.88831L3.19366 13.2943C3.21937 13.5502 3.33952 13.7872 3.53065 13.9593C3.72178 14.1313 3.97016 14.2259 4.22729 14.2246H11.7728C12.0299 14.2259 12.2783 14.1313 12.4694 13.9593C12.6605 13.7872 12.7807 13.5502 12.8064 13.2943L13.4266 3.88831', stroke: 'currentColor' }),
        h('path', { key: 'd', d: 'M6.44946 6.98926V11.1238', stroke: 'currentColor' }),
        h('path', { key: 'e', d: 'M9.55054 6.98926V11.1238', stroke: 'currentColor' }),
      ])
    }

    function IconPin({ filled }) {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        filled
          ? h('path', { key: 'a', d: 'M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z', fill: 'currentColor', stroke: 'currentColor', strokeLinejoin: 'round' })
          : h('path', { key: 'a', d: 'M9.96976 1.70572L13.1554 3.93629L10.9019 8.12317L11.5158 11.605L10.7192 12.7427L2.52767 7.00693L3.3243 5.86922L6.80612 5.25528L9.96976 1.70572Z', stroke: 'currentColor', strokeLinejoin: 'round' }),
        h('path', { key: 'b', d: 'M6.05285 9.47511C6.27284 9.16094 6.70586 9.08458 7.02003 9.30457C7.3342 9.52455 7.41055 9.95757 7.19057 10.2717L3.98587 14.4708L3.21223 13.9291L6.05285 9.47511Z', fill: 'currentColor' }),
      ])
    }

    function IconEllipsis() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true' }, [
        h('path', { key: 'a', d: 'M3 9C3.55228 9 4 8.55228 4 8C4 7.44772 3.55228 7 3 7C2.44772 7 2 7.44772 2 8C2 8.55228 2.44772 9 3 9Z', fill: 'currentColor' }),
        h('path', { key: 'b', d: 'M8 9C8.55228 9 9 8.55228 9 8C9 7.44772 8.55228 7 8 7C7.44772 7 7 7.44772 7 8C7 8.55228 7.44772 9 8 9Z', fill: 'currentColor' }),
        h('path', { key: 'c', d: 'M13 9C13.5523 9 14 8.55228 14 8C14 7.44772 13.5523 7 13 7C12.4477 7 12 7.44772 12 8C12 8.55228 12.4477 9 13 9Z', fill: 'currentColor' }),
      ])
    }

    function IconNewChat({ size }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M2.37091 11.2501C1.58745 9.89288 1.32067 8.29835 1.61969 6.76006C1.91872 5.22177 2.76342 3.8433 3.99826 2.87846C5.2331 1.91362 6.77494 1.42737 8.33988 1.50925C9.90482 1.59113 11.3875 2.23562 12.5149 3.32406C13.6425 4.41269 14.3387 5.87206 14.4754 7.4334C14.612 8.99474 14.18 10.5529 13.2587 11.8209C12.3375 13.0888 10.9891 13.9813 9.46194 14.3337C8.18691 14.628 6.85895 14.5294 5.64989 14.0605C5.1712 13.8748 4.76962 13.4932 4.26534 13.3967C3.67413 13.2835 2.95257 13.5598 2.03794 14.3337', stroke: 'currentColor' }),
        h('path', { key: 'b', d: 'M8 5V11', stroke: 'currentColor' }),
        h('path', { key: 'c', d: 'M5 8H11', stroke: 'currentColor' }),
      ])
    }

    function IconPlus() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1.15 }, [
        h('path', { key: 'a', d: 'M2.5 8H13.5', stroke: 'currentColor' }),
        h('path', { key: 'b', d: 'M8 2.5V13.5', stroke: 'currentColor' }),
      ])
    }

    function IconEdit() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M8.85596 2.69971H4.19971C3.37141 2.69971 2.69992 3.37146 2.69971 4.19971V11.8003C2.69992 12.6285 3.37141 13.3003 4.19971 13.3003H11.8003C12.6283 13.2999 13.3001 12.6283 13.3003 11.8003V7.89893H14.3003V11.8003C14.3001 13.1806 13.1806 14.2999 11.8003 14.3003H4.19971C2.81913 14.3003 1.69992 13.1808 1.69971 11.8003V4.19971C1.69992 2.81918 2.81913 1.69971 4.19971 1.69971H8.85596V2.69971Z', fill: 'currentColor' }),
        h('path', { key: 'b', d: 'M7.7849 8.23878L13.888 2.13574', stroke: 'currentColor' }),
      ])
    }

    function IconFork() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M1.01503 8.0001L5.6964 8.0001C6.41913 8.0001 6.78049 8.0001 7.12115 7.91951C7.4232 7.84804 7.71233 7.73014 7.97821 7.57C8.27809 7.38939 8.5364 7.13669 9.05303 6.63129L11.3281 4.40564', stroke: 'currentColor' }),
        h('path', { key: 'b', d: 'M1.01221 7.9999L5.6964 7.9999C6.41913 7.9999 6.78049 7.9999 7.12115 8.08049C7.4232 8.15196 7.71233 8.26986 7.97821 8.43C8.27809 8.61061 8.5364 8.86331 9.05303 9.36871L11.3281 11.5944', stroke: 'currentColor' }),
      ])
    }

    function IconCopy() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', xmlns: 'http://www.w3.org/2000/svg', 'aria-hidden': 'true', strokeWidth: 1 }, [
        h('path', { key: 'a', d: 'M5.75 5.25H12.25A1 1 0 0 1 13.25 6.25V12.75A1 1 0 0 1 12.25 13.75H5.75A1 1 0 0 1 4.75 12.75V6.25A1 1 0 0 1 5.75 5.25Z', stroke: 'currentColor' }),
        h('path', { key: 'b', d: 'M10.5 3.75V3.25A1 1 0 0 0 9.5 2.25H3.25A1 1 0 0 0 2.25 3.25V9.5A1 1 0 0 0 3.25 10.5H3.75', stroke: 'currentColor' }),
      ])
    }

    function SectionHeader({ label, count, open, onToggle, onContextMenu, actions }) {
      return h('div', {
        className: 'dswb-section',
        role: 'button',
        tabIndex: 0,
        'aria-expanded': open,
        onClick: (event) => {
          if (event.target.closest('button')) return
          onToggle()
        },
        onContextMenu: onContextMenu ? (event) => {
          event.preventDefault()
          event.stopPropagation()
          onContextMenu(event)
        } : undefined,
        onKeyDown: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onToggle()
          }
        },
      }, [
        h(IconChevron, { key: 'c', open }),
        h('span', { key: 'l', className: 'dswb-slabel' }, label),
        count !== undefined ? h('span', { key: 'n', className: 'dswb-count' }, count) : null,
        actions ? h(React.Fragment, { key: 'a' }, actions) : null,
      ])
    }

    function SessionRow({ session, status, archived, selected, flash, indexLabel, simple, pinned, t, onOpen, onMenu, onArchive, onPin, onUnpin, onArchivedClick, onHoverEnter, rowRef }) {
      const title = session.blank ? t('newSession') : (session.title || t('untitled'))
      const pending = status && status.pendingInteraction && status.pendingInteraction.kind ? true : false
      const running = status ? status.running === true : session.running === true
      const completed = status ? status.completionUnread === true : false
      const lead = pending
        ? h('span', { key: 'lead', className: 'dswb-lead', 'aria-hidden': true }, h('span', { className: 'dswb-dot warn' }))
        : running
          ? h('span', { key: 'lead', className: 'dswb-lead', 'aria-hidden': true }, h(Spinner))
          : completed
            ? h('span', { key: 'lead', className: 'dswb-lead', 'aria-hidden': true }, h('span', { className: 'dswb-dot done' }))
            : h('span', { key: 'lead', className: 'dswb-lead', 'aria-hidden': true })
      const actions = simple ? null : h('span', { className: 'dswb-actions', onClick: (event) => event.stopPropagation() }, [
        h('button', {
          key: 'm', type: 'button', className: 'dswb-iconbtn', title: t('more'), 'aria-label': t('more'),
          onClick: (event) => { event.stopPropagation(); onMenu(event, session) },
        }, h(IconEllipsis)),
        h('button', {
          key: 'a', type: 'button', className: 'dswb-iconbtn', title: archived ? t('unarchive') : t('archive'), 'aria-label': archived ? t('unarchive') : t('archive'),
          onClick: (event) => { event.stopPropagation(); onArchive(session) },
        }, h(IconArchive)),
        h('button', {
          key: 'p',
          type: 'button',
          className: 'dswb-iconbtn' + (pinned ? ' is-active' : ''),
          title: pinned ? t('unpin') : t('pin'),
          'aria-label': pinned ? t('unpin') : t('pin'),
          'aria-pressed': pinned,
          onClick: (event) => {
            event.stopPropagation()
            if (pinned) onUnpin(session)
            else onPin(session)
          },
        }, h(IconPin, { filled: pinned })),
      ])
      return h('div', {
        ref: rowRef,
        role: 'button',
        tabIndex: 0,
        className: 'dswb-row' + (indexLabel === undefined ? ' nested' : '') + (selected ? ' selected' : '') + (flash ? ' dswb-flash' : '') + (pinned ? ' is-pinned' : '') + (archived ? ' is-archived' : ''),
        title,
        onClick: () => {
          if (archived) {
            if (onArchivedClick) onArchivedClick(session)
            return
          }
          onOpen(session.id)
        },
        onMouseEnter: onHoverEnter,
        onKeyDown: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onOpen(session.id)
          }
        },
        onContextMenu: (event) => {
          event.preventDefault()
          event.stopPropagation()
          onMenu(event, session)
        },
      }, [
        lead,
        h('span', { key: 't', className: 'dswb-rtitle' }, title),
        h('span', { key: 'm', className: 'dswb-time' }, relativeTime(t, session.updatedAt)),
        pinned ? h('span', { key: 'ps', className: 'dswb-pinstatic', 'aria-hidden': true }, h(IconPin, { filled: true })) : null,
        actions,
      ])
    }

    function Menu({ menu, t, onClose, onPick }) {
      const ref = useRef(null)
      const [tip, setTip] = useState(null)
      useEffect(() => {
        const onDown = (event) => {
          if (ref.current && ref.current.contains(event.target)) return
          onClose()
        }
        const onKey = (event) => {
          if (event.key === 'Escape') onClose()
        }
        document.addEventListener('pointerdown', onDown, true)
        document.addEventListener('keydown', onKey, true)
        return () => {
          document.removeEventListener('pointerdown', onDown, true)
          document.removeEventListener('keydown', onKey, true)
        }
      }, [onClose])

      const items = menu.items
      const width = 244
      const separators = items.filter((item) => item.separator).length
      const height = items.length * 32 + separators * 9 + 18
      const left = Math.max(8, Math.min(menu.x, window.innerWidth - width - 8))
      const top = Math.max(8, Math.min(menu.y, window.innerHeight - height - 8))

      const showTip = (event, text) => {
        const rect = event.currentTarget.getBoundingClientRect()
        const maxLeft = window.innerWidth - 380
        setTip({
          text,
          left: Math.max(8, Math.min(rect.right + 10, maxLeft)),
          top: rect.top + rect.height / 2,
        })
      }

      return h(React.Fragment, null, [
        h('div', {
          key: 'menu',
          ref,
          className: 'dswb-menu',
          role: 'menu',
          style: { left, top },
          onContextMenu: (event) => event.preventDefault(),
        }, items.map((item, index) => [
          item.separator ? h('div', { key: 'sep' + index, className: 'dswb-sep' }) : null,
          h('button', {
            key: item.id,
            type: 'button',
            role: 'menuitem',
            className: item.danger ? 'dswb-danger' : undefined,
            onMouseEnter: item.title ? (event) => showTip(event, item.title) : undefined,
            onMouseLeave: item.title ? () => setTip(null) : undefined,
            onClick: () => {
              onClose()
              onPick(item)
            },
          }, [
            h('span', { key: 'i', className: 'dswb-mico' }, item.icon || null),
            h('span', { key: 'l', className: 'dswb-mlabel' }, item.label),
            item.checked ? h('span', { key: 'c', className: 'dswb-check' }, '✓') : null,
            !item.checked && item.shortcut ? h('span', { key: 'k', className: 'dswb-mkey' }, item.shortcut) : null,
          ]),
        ])),
        tip ? h('div', {
          key: 'tip',
          className: 'dswb-tip',
          role: 'tooltip',
          style: { left: tip.left, top: tip.top },
        }, tip.text) : null,
      ])
    }

    function Modal({ title, children, confirmLabel, cancelLabel, danger, onConfirm, onCancel }) {
      useEffect(() => {
        const onKey = (event) => {
          if (event.key === 'Escape') onCancel()
        }
        document.addEventListener('keydown', onKey, true)
        return () => document.removeEventListener('keydown', onKey, true)
      }, [onCancel])
      return h(React.Fragment, null, [
        h('div', { key: 'scrim', className: 'dswb-scrim', onClick: onCancel }),
        h('div', { key: 'box', className: 'dswb-modal', role: 'dialog', 'aria-modal': true }, [
          h('h2', { key: 'h' }, title),
          children,
          h('div', { key: 'f', className: 'dswb-modalfoot' }, [
            h('button', { key: 'c', type: 'button', className: 'dswb-btn', onClick: onCancel }, cancelLabel),
            h('button', {
              key: 'o',
              type: 'button',
              className: 'dswb-btn ' + (danger ? 'danger' : 'primary'),
              onClick: onConfirm,
            }, confirmLabel),
          ]),
        ]),
      ])
    }

    function WorkbenchSidebar(props) {
      const {
        t: translate,
        wide,
        expandSidebar,
        useSessions,
        useWorkspaces,
        useSessionStatus,
        useShortcuts,
        useHostInfo,
        renderFactorySlot,
        wbStart,
        wbOpen,
        wbArchive,
        wbUnarchive,
        wbPin,
        wbUnpin,
        wbFork,
        wbRenameSession,
        wbRenameWorkspace,
        wbDeleteWorkspace,
        wbInsertBefore,
        wbCreateWorkspace,
        wbPickDirectory,
        wbOpenFolder,
        wbOpenWorkspace,
        wbCreateSession,
        wbProvisionChat,
      } = props
      const t = typeof translate === 'function' ? translate : (key) => key
      const actions = useMemo(() => ({
        startSession: wbStart,
        openSession: wbOpen,
        archiveSession: wbArchive,
        unarchiveSession: wbUnarchive,
        pinSession: wbPin,
        unpinSession: wbUnpin,
        forkSession: wbFork,
        renameSession: wbRenameSession,
        renameWorkspace: wbRenameWorkspace,
        deleteWorkspace: wbDeleteWorkspace,
        insertBefore: wbInsertBefore,
        createWorkspace: wbCreateWorkspace,
        pickDirectory: wbPickDirectory,
        openFolder: wbOpenFolder,
        openWorkspace: wbOpenWorkspace,
        createSession: wbCreateSession,
        provisionChat: wbProvisionChat,
      }), [wbStart, wbOpen, wbArchive, wbUnarchive, wbPin, wbUnpin, wbFork, wbRenameSession, wbRenameWorkspace, wbDeleteWorkspace, wbInsertBefore, wbCreateWorkspace, wbPickDirectory, wbOpenFolder, wbCreateSession, wbProvisionChat])

      const useSessionsHook = typeof useSessions === 'function' ? useSessions : () => () => undefined
      const useWorkspacesHook = typeof useWorkspaces === 'function' ? useWorkspaces : () => () => undefined
      const useSessionStatusHook = typeof useSessionStatus === 'function' ? useSessionStatus : null
      const features = useFeatures()

      const [sections, setSections] = useStored('dswb.sections.v1', { recent: true, workspaces: true, chat: true })
      const [collapsedGroups, setCollapsedGroups] = useStored('dswb.groups.v1', {})
      const [groupCounts, setGroupCounts] = useStored('dswb.counts.v1', {})
      const [recentCount, setRecentCount] = useStored('dswb.recentCount.v1', RECENT_LIMIT)
      const [chatWorkspaceId, setChatWorkspaceId] = useStored('dswb.chatWorkspace.v1', '')
      const [sortMode, setSortMode] = useStored('dswb.sort.v1', 'recent')
      const [archivedFilter, setArchivedFilter] = useStored('dswb.archived.v1', 'hidden')
      const [searchOpen, setSearchOpen] = useState(false)
      const [query, setQuery] = useState('')
      const [menu, setMenu] = useState(null)
      const [dialog, setDialog] = useState(null)
      const [toast, setToast] = useState(null)
      const [busy, setBusy] = useState(false)
      const [flashId, setFlashId] = useState(null)
      const [workspacePick, setWorkspacePick] = useState(null)
      const workspaceAnchorRef = useRef(null)

      const list = useSessionsHook((state) => state)
      const items = useWorkspacesHook((state) => state.items)
      const phase = useWorkspacesHook((state) => state.phase)
      const archivedIds = useWorkspacesHook((state) => state.archivedSessionIds)
      const pinnedIds = useWorkspacesHook((state) => state.pinnedSessionIds)
      const statuses = useSessionStatusHook ? useSessionStatusHook((state) => state) : undefined
      const hostHome = typeof useHostInfo === 'function' ? useHostInfo((info) => (info && typeof info.home === 'string' ? info.home : '')) : ''
      const loading = phase !== undefined && phase !== 'ready'
      const provisioned = useRef(false)

      useEffect(() => {
        if (loading) return
        if (!features.chatWorkspace) return
        if (!Array.isArray(items) || items.length === 0) return
        if (chatWorkspaceId) {
          if (!items.some((workspace) => workspace.workspaceId === chatWorkspaceId)) setChatWorkspaceId('')
          return
        }
        if (provisioned.current) return
        provisioned.current = true
        void (async () => {
          try {
            const id = await actions.provisionChat(hostHome)
            if (id) setChatWorkspaceId(id)
            else setToast({ message: t('chatWorkspacePending') })
          } catch (error) {
            console.warn('[session-sidebar-extended] chat workspace provisioning failed', error)
            setToast({
              message: t('chatWorkspaceFailed') + '：' + (error && error.message ? error.message : String(error)),
            })
          }
        })()
      }, [loading, items, chatWorkspaceId, setChatWorkspaceId, actions, hostHome, features.chatWorkspace])

      const rowRefs = useRef({})
      const [reveal, setReveal] = useState(null)
      const groupRefs = useRef({})
      const holdRef = useRef(null)
      const dragLive = useRef(null)
      const suppressClickRef = useRef(false)
      const [dragState, setDragState] = useState(null)
      const [holdId, setHoldId] = useState(null)

      const showToast = useCallback((text) => {
        setToast({ message: text })
      }, [])

      const [hoverCard, setHoverCard] = useState(null)
      const hoverTimer = useRef(null)
      const hoverCardOpenRef = useRef(false)
      const clearHoverCard = useCallback(() => {
        if (hoverTimer.current !== null) {
          window.clearTimeout(hoverTimer.current)
          hoverTimer.current = null
        }
        hoverCardOpenRef.current = false
        setHoverCard(null)
      }, [])
      const scheduleHoverCard = useCallback((event, content) => {
        if (hoverTimer.current !== null) {
          window.clearTimeout(hoverTimer.current)
          hoverTimer.current = null
        }
        const rect = event.currentTarget.getBoundingClientRect()
        const show = () => {
          hoverTimer.current = null
          const cardWidth = 340
          hoverCardOpenRef.current = true
          setHoverCard({
            ...content,
            left: Math.max(8, Math.min(rect.right + 10, window.innerWidth - cardWidth - 8)),
            top: Math.max(8, Math.min(rect.top - 4, window.innerHeight - 160)),
          })
        }
        if (hoverCardOpenRef.current) {
          show()
          return
        }
        hoverTimer.current = window.setTimeout(show, 800)
      }, [])

      useEffect(() => {
        if (!hoverCard) return
        const onKey = (event) => {
          if (event.key === 'Escape' || event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            clearHoverCard()
          }
        }
        document.addEventListener('keydown', onKey, true)
        return () => document.removeEventListener('keydown', onKey, true)
      }, [hoverCard, clearHoverCard])

      useEffect(() => {
        if (!toast) return
        const timer = window.setTimeout(() => setToast((current) => (current === toast ? null : current)), toast.actionLabel ? 6000 : 2200)
        return () => window.clearTimeout(timer)
      }, [toast])

      const archived = useMemo(() => new Set(archivedIds || []), [archivedIds])
      const pinned = useMemo(() => new Set(pinnedIds || []), [pinnedIds])

      const byId = (list && list.byId) || {}
      const ids = (list && list.ids) || []
      const mainId = useMemo(() => {
        for (const id of Object.keys(byId)) {
          const row = byId[id]
          if (row && row.retainedBy && (row.retainedBy.mainView || 0) > 0) return id
        }
        return undefined
      }, [byId])

      const visibleSessions = useMemo(() => {
        const result = {}
        for (const id of ids) {
          const row = byId[id]
          if (!row) continue
          const isArchived = archived.has(id)
          if (archivedFilter === 'hidden' && isArchived) continue
          if (archivedFilter === 'only' && !isArchived) continue
          if (row.blank && id !== mainId) continue
          result[id] = row
        }
        return result
      }, [ids, byId, archived, mainId, archivedFilter])

      const sortSessions = useCallback((rows) => {
        const score = (row) => {
          const status = statuses && typeof statuses.get === 'function' ? statuses.get(row.id) : undefined
          return {
            pinned: pinned.has(row.id) ? 1 : 0,
            updated: (status && status.updatedAt) || row.updatedAt || 0,
          }
        }
        return rows.slice().sort((a, b) => {
          const sa = score(a)
          const sb = score(b)
          if (sa.pinned !== sb.pinned) return sb.pinned - sa.pinned
          if (sa.updated !== sb.updated) return sb.updated - sa.updated
          return a.id < b.id ? -1 : 1
        })
      }, [pinned, statuses])

      const groups = useMemo(() => {
        const registered = Array.isArray(items) ? items : []
        const accounted = new Set()
        const built = []
        const chatMembers = []
        for (const workspace of registered) {
          const memberIds = Array.isArray(workspace.sessionIds) ? workspace.sessionIds : []
          const members = []
          for (const id of memberIds) {
            accounted.add(id)
            const row = visibleSessions[id]
            if (row) members.push(row)
          }
          if (workspace.workspaceId === chatWorkspaceId) {
            chatMembers.push(...members)
            continue
          }
          const sorted = sortSessions(members)
          let latest = 0
          let running = false
          for (const member of members) {
            latest = Math.max(latest, member.updatedAt || 0)
            const status = statuses && typeof statuses.get === 'function' ? statuses.get(member.id) : undefined
            if (status ? status.running === true : member.running === true) running = true
          }
          if (archivedFilter === 'only' && members.length === 0) continue
          built.push({
            id: workspace.workspaceId,
            title: workspace.title || basename(workspace.path) || workspace.workspaceId,
            path: workspace.path,
            createdAt: workspace.createdAt,
            members: sorted,
            running,
            latest: latest || (Date.parse(workspace.createdAt || '') || 0),
          })
        }
        if (sortMode === 'recent') built.sort((a, b) => b.latest - a.latest)
        const stray = []
        for (const id of ids) {
          if (accounted.has(id)) continue
          const row = visibleSessions[id]
          if (row) stray.push(row)
        }
        return { workspaces: built, chat: sortSessions(chatMembers.concat(stray)) }
      }, [items, visibleSessions, sortSessions, sortMode, ids, statuses, chatWorkspaceId])

      const commitReorder = useCallback(async (dragId, overId, after) => {
        const ids = groups.workspaces.map((group) => group.id)
        if (ids.indexOf(dragId) < 0 || ids.indexOf(overId) < 0) return
        const rest = ids.filter((id) => id !== dragId)
        const overInRest = rest.indexOf(overId)
        if (overInRest < 0) return
        const insertIndex = after ? overInRest + 1 : overInRest
        const beforeId = rest[insertIndex]
        try {
          if (actions.insertBefore) await actions.insertBefore(dragId, beforeId)
        } catch (error) {
          showToast(error && error.message ? error.message : String(error))
        }
      }, [groups.workspaces, actions, showToast])

      const cancelHold = useCallback(() => {
        if (holdRef.current) {
          window.clearTimeout(holdRef.current.timer)
          holdRef.current = null
        }
        setHoldId(null)
      }, [])

      useEffect(() => () => cancelHold(), [cancelHold])

      useEffect(() => {
        const active = dragState && dragState.id
        if (!active) return
        const onMove = (event) => {
          const ids = groups.workspaces.map((group) => group.id)
          let overId = active
          let after = false
          for (const id of ids) {
            const node = groupRefs.current[id]
            if (!node) continue
            const rect = node.getBoundingClientRect()
            if (event.clientY <= rect.bottom) {
              overId = id
              after = event.clientY > rect.top + rect.height / 2
              break
            }
            overId = id
            after = true
          }
          const next = { id: active, overId, after }
          dragLive.current = next
          setDragState(next)
        }
        const finish = () => {
          const current = dragLive.current
          dragLive.current = null
          setDragState(null)
          setHoldId(null)
          document.body.style.cursor = ''
          suppressClickRef.current = true
          window.setTimeout(() => { suppressClickRef.current = false }, 0)
          if (current && current.overId && current.overId !== current.id) {
            void commitReorder(current.id, current.overId, current.after === true)
          }
        }
        window.addEventListener('pointermove', onMove)
        window.addEventListener('pointerup', finish, { once: true })
        window.addEventListener('pointercancel', finish, { once: true })
        return () => {
          window.removeEventListener('pointermove', onMove)
          window.removeEventListener('pointerup', finish)
          window.removeEventListener('pointercancel', finish)
        }
      }, [dragState && dragState.id, groups.workspaces, commitReorder])

      const startHold = useCallback((event, id) => {
        if (!features.dragSort) return
        if (sortMode !== 'manual') return
        if (event.button !== undefined && event.button !== 0) return
        if (event.target && event.target.closest && event.target.closest('button')) return
        cancelHold()
        setHoldId(id)
        const startX = event.clientX
        const startY = event.clientY
        const timer = window.setTimeout(() => {
          holdRef.current = { id, armed: true }
          const next = { id, overId: id }
          dragLive.current = next
          setDragState(next)
          document.body.style.cursor = 'grabbing'
        }, 180)
        holdRef.current = { id, startX, startY, timer, armed: false }
      }, [sortMode, cancelHold, features.dragSort])

      const moveHold = useCallback((event) => {
        const hold = holdRef.current
        if (!hold || hold.armed) return
        if (Math.abs(event.clientX - hold.startX) > 6 || Math.abs(event.clientY - hold.startY) > 6) cancelHold()
      }, [cancelHold])

      const ownerOf = useCallback((sessionId) => {
        for (const group of groups.workspaces) {
          if (group.members.some((member) => member.id === sessionId)) return { kind: 'workspace', group }
        }
        return { kind: 'chat', group: undefined }
      }, [groups])

      const allSessions = useMemo(() => {
        const merged = []
        for (const group of groups.workspaces) merged.push(...group.members)
        merged.push(...groups.chat)
        return merged.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      }, [groups])

      const recent = allSessions.slice(0, Math.max(RECENT_LIMIT, recentCount))
      const recentRemaining = allSessions.length - recent.length

      const normalizedQuery = query.trim().toLowerCase()
      const searchActive = searchOpen && normalizedQuery.length > 0
      const searchResults = searchActive
        ? allSessions.filter((session) => {
          if ((session.title || '').toLowerCase().includes(normalizedQuery)) return true
          const owner = ownerOf(session.id)
          const label = owner.kind === 'workspace' && owner.group ? owner.group.title : t('chat')
          return label.toLowerCase().includes(normalizedQuery)
        }).slice(0, 40)
        : []

      const openSession = useCallback((id) => {
        actions.openSession && actions.openSession(id)
      }, [actions])

      const openMenu = useCallback((event, payload) => {
        clearHoverCard()
        setMenu({ x: event.clientX, y: event.clientY, ...payload })
      }, [clearHoverCard])

      const revealInTree = useCallback((sessionId) => {
        const owner = ownerOf(sessionId)
        if (owner.kind === 'workspace' && owner.group) {
          setCollapsedGroups((prev) => ({ ...prev, [owner.group.id]: false }))
          const index = owner.group.members.findIndex((member) => member.id === sessionId)
          if (index >= 0) {
            setGroupCounts((prev) => ({
              ...prev,
              [owner.group.id]: Math.max(prev[owner.group.id] || GROUP_LIMIT, index + 1),
            }))
          }
          setSections((prev) => ({ ...prev, workspaces: true }))
        } else {
          setSections((prev) => ({ ...prev, chat: true }))
        }
        setReveal({ id: sessionId, tick: Date.now() })
      }, [ownerOf, setCollapsedGroups, setGroupCounts, setSections])

      const jumpToSession = useCallback((sessionId) => {
        revealInTree(sessionId)
        openSession(sessionId)
      }, [openSession, revealInTree])

      useEffect(() => {
        if (!reveal) return
        const node = rowRefs.current[reveal.id]
        if (node === undefined) return
        if (typeof node.scrollIntoView === 'function') node.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
        setFlashId(reveal.id)
        setReveal(null)
      }, [reveal])

      useEffect(() => {
        if (!flashId) return
        const timer = window.setTimeout(() => setFlashId(null), 1400)
        return () => window.clearTimeout(timer)
      }, [flashId])

      const shortcutRows = typeof useShortcuts === 'function' ? useShortcuts((rows) => rows) : null
      const shortcutLabel = useCallback((id) => {
        if (!Array.isArray(shortcutRows)) return ''
        const row = shortcutRows.find((entry) => entry.id === id)
        if (!row || !Array.isArray(row.keys) || row.keys.length === 0) return ''
        const joined = row.keys.some((key) => String(key).includes('+')) ? row.keys.join(' ') : row.keys.join(' + ')
        return joined.replace(/\s+/g, ' ').trim()
      }, [shortcutRows])

      const workspaceMenuItems = useCallback(() => ([
        { id: 'new-session', label: t('newSession'), icon: h(IconNewChat, { size: 16 }) },
        { id: 'open-folder', label: t('openFolder'), icon: h(FolderIcon, { open: true }) },
        { id: 'rename', label: t('rename'), icon: h(IconEdit) },
        { id: 'delete', label: t('deleteWorkspace'), icon: h(IconTrash), danger: true, separator: true },
      ]), [t])

      const sessionMenuItems = useCallback((session) => {
        const isArchived = archived.has(session.id)
        const isPinned = pinned.has(session.id)
        const head = []
        if (session.blank === true && chatWorkspaceId && actions.openWorkspace) {
          head.push({ id: 'switch-chat', label: t('switchToChat'), icon: h(IconNewChat, { size: 16 }) })
        }
        return head.concat([
          {
            id: isPinned ? 'unpin' : 'pin',
            label: isPinned ? t('unpin') : t('pin'),
            icon: h(IconPin, { filled: isPinned }),
          },
          { id: 'rename', label: t('rename'), icon: h(IconEdit), shortcut: shortcutLabel('session.rename') },
          { id: 'fork', label: t('fork'), icon: h(IconFork), shortcut: shortcutLabel('session.fork') },
          {
            id: 'archive',
            label: isArchived ? t('unarchive') : t('archive'),
            icon: h(IconArchive),
            shortcut: shortcutLabel('session.archive'),
          },
          { id: 'copy-id', label: t('copySessionId'), icon: h(IconCopy), separator: true },
        ])
      }, [actions, archived, chatWorkspaceId, pinned, shortcutLabel, t])

      const runWorkspaceAction = useCallback(async (itemId, group) => {
        if (itemId === 'new-session') {
          actions.startSession && actions.startSession(group.id)
          return
        }
        if (itemId === 'open-folder') {
          try {
            await actions.openFolder(group.path)
          } catch (error) {
            showToast(t('openFolderFailed'))
          }
          return
        }
        if (itemId === 'rename') {
          setDialog({ type: 'rename-workspace', id: group.id, value: group.title })
          return
        }
        if (itemId === 'delete') {
          setDialog({ type: 'delete-workspace', id: group.id, value: group.title })
        }
      }, [actions, showToast, t])

      const runSessionAction = useCallback(async (itemId, session) => {
        try {
          if (itemId === 'switch-chat') {
            if (chatWorkspaceId && actions.openWorkspace) await actions.openWorkspace(chatWorkspaceId)
            else showToast(t('chatWorkspaceUnset'))
            return
          }
          if (itemId === 'pin') { await (actions.pinSession && actions.pinSession(session.id)); return }
          if (itemId === 'unpin') { await (actions.unpinSession && actions.unpinSession(session.id)); return }
          if (itemId === 'rename') { setDialog({ type: 'rename-session', id: session.id, value: session.title || '' }); return }
          if (itemId === 'fork') { await (actions.forkSession && actions.forkSession(session.id)); return }
          if (itemId === 'archive') {
            if (archived.has(session.id)) {
              await (actions.unarchiveSession && actions.unarchiveSession(session.id))
              return
            }
            await (actions.archiveSession && actions.archiveSession(session.id))
            setToast({
              message: t('sessionArchived'),
              actionLabel: t('undo'),
              onAction: () => {
                if (actions.unarchiveSession) void actions.unarchiveSession(session.id)
              },
            })
            return
          }
          if (itemId === 'copy-id') {
            const ok = await copyText(session.id)
            showToast(ok ? t('copied') : t('copyFailed'))
          }
        } catch (error) {
          showToast(error && error.message ? error.message : String(error))
        }
      }, [actions, archived, showToast, t])

      const confirmDialog = useCallback(async () => {
        if (!dialog || busy) return
        setBusy(true)
        try {
          if (dialog.type === 'rename-workspace' || dialog.type === 'rename-session') {
            const next = (dialog.value || '').trim()
            if (next) {
              if (dialog.type === 'rename-workspace' && actions.renameWorkspace) await actions.renameWorkspace(dialog.id, next)
              if (dialog.type === 'rename-session' && actions.renameSession) await actions.renameSession(dialog.id, next)
            }
          } else if (dialog.type === 'delete-workspace' && actions.deleteWorkspace) {
            await actions.deleteWorkspace(dialog.id)
          }
          setDialog(null)
        } catch (error) {
          showToast(error && error.message ? error.message : String(error))
        } finally {
          setBusy(false)
        }
      }, [actions, busy, dialog, showToast])

      /**
       * Ask for one directory the way the host actually composes the picker.
       * DSH Desktop injects `__DSH_DIRECTORY_PICKER__` (the official native
       * surface uses it); otherwise the composed Host Remote serves either the
       * native chooser or the browse dialog. A Host composed for `browse`
       * refuses `pick()`, so that answer reports `browse` and the caller opens
       * the official `workspace.picker` instead of surfacing a wire error.
       */
      const pickDirectoryCompat = useCallback(async () => {
        const bridge = typeof globalThis === 'undefined' ? undefined : globalThis.__DSH_DIRECTORY_PICKER__
        if (bridge && typeof bridge.pick === 'function') {
          try {
            return { path: await bridge.pick() }
          } catch {
            // Bridge unavailable in this shell: fall through to the composed Host picker.
          }
        }
        if (!actions.pickDirectory) return { path: null }
        try {
          return { path: await actions.pickDirectory() }
        } catch (error) {
          const message = error && error.message ? error.message : String(error)
          if (/directory-picker\/unavailable|needs the native capability|composed picker serves/i.test(message)
            && typeof renderFactorySlot === 'function') {
            return { browse: true }
          }
          throw error
        }
      }, [actions, renderFactorySlot])

      const addWorkspace = useCallback(async () => {
        try {
          const picked = await pickDirectoryCompat()
          if (picked.browse) {
            setWorkspacePick({ mode: 'add', anchor: workspaceAnchorRef })
            return
          }
          if (picked.path && actions.createWorkspace) await actions.createWorkspace({ path: picked.path })
        } catch (error) {
          showToast(error && error.message ? error.message : String(error))
        }
      }, [actions, pickDirectoryCompat, showToast])

      const newChat = useCallback(async () => {
        try {
          if (chatWorkspaceId && actions.createSession) {
            const id = await actions.createSession({ workspaceId: chatWorkspaceId })
            if (id) {
              actions.openSession && actions.openSession(id)
              return
            }
          }
          actions.startSession && actions.startSession()
        } catch (error) {
          showToast(error && error.message ? error.message : String(error))
        }
      }, [actions, chatWorkspaceId, showToast])

      const setChatWorkspace = useCallback(async () => {
        try {
          const picked = await pickDirectoryCompat()
          if (picked.browse) {
            setWorkspacePick({
              mode: 'chat',
              anchor: pointAnchor(menu && menu.x ? menu.x : 16, menu && menu.y ? menu.y : 16),
            })
            return
          }
          const path = picked.path
          if (!path) return
          const existing = (Array.isArray(items) ? items : []).find((workspace) => workspace.path === path)
          if (existing) {
            setChatWorkspaceId(existing.workspaceId)
            return
          }
          const created = await actions.createWorkspace({ path })
          const id = created && (created.workspaceId || created.id)
          if (id) setChatWorkspaceId(id)
        } catch (error) {
          showToast(error && error.message ? error.message : String(error))
        }
      }, [actions, items, menu, pickDirectoryCompat, setChatWorkspaceId, showToast])

      const chatMenuItems = useCallback(() => {
        const chatWorkspace = (Array.isArray(items) ? items : []).find((workspace) => workspace.workspaceId === chatWorkspaceId)
        const entries = [{ id: 'new-chat', label: t('newChat'), icon: h(IconNewChat, { size: 16 }) }]
        if (chatWorkspace) entries.push({ id: 'open-chat-folder', label: t('openFolder'), icon: h(FolderIcon, { open: true }) })
        if (features.chatWorkspace) {
          entries.push({
            id: 'set-chat-dir',
            label: t('setChatWorkspace'),
            icon: h(FolderIcon, { open: false }),
            separator: true,
            title: chatWorkspace && chatWorkspace.path ? chatWorkspace.path : t('chatWorkspaceUnset'),
          })
        }
        return entries
      }, [chatWorkspaceId, items, t, features.chatWorkspace])

      const runChatAction = useCallback(async (itemId) => {
        if (itemId === 'new-chat') return newChat()
        if (itemId === 'set-chat-dir') return setChatWorkspace()
        if (itemId === 'open-chat-folder') {
          const chatWorkspace = (Array.isArray(items) ? items : []).find((workspace) => workspace.workspaceId === chatWorkspaceId)
          if (!chatWorkspace || !chatWorkspace.path) return
          try {
            await actions.openFolder(chatWorkspace.path)
          } catch {
            showToast(t('openFolderFailed'))
          }
        }
      }, [actions, chatWorkspaceId, items, newChat, setChatWorkspace, showToast, t])

      if (!wide) {
        return h('div', { className: 'dswb-root dswb-rail' }, [
          h('button', {
            key: 'new', type: 'button', title: t('newSession'), 'aria-label': t('newSession'),
            onClick: () => actions.startSession && actions.startSession(),
          }, h(IconNewChat, { size: 18 })),
          h('button', {
            key: 'expand', type: 'button', title: t('expand'), 'aria-label': t('expand'),
            onClick: () => expandSidebar && expandSidebar(),
          }, h(IconChevron, { open: false })),
        ])
      }

      const toggleSection = (key) => setSections((prev) => ({ ...prev, [key]: !prev[key] }))
      const toggleGroup = (id) => setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }))

      const renderRow = (session, indexLabel) => h(SessionRow, {
        key: indexLabel === undefined ? session.id : 'recent-' + session.id,
        session,
        status: statuses && typeof statuses.get === 'function' ? statuses.get(session.id) : undefined,
        selected: indexLabel === undefined && session.id === mainId,
        flash: flashId === session.id,
        indexLabel,
        simple: indexLabel !== undefined,
        pinned: pinned.has(session.id),
        archived: archived.has(session.id),
        onArchivedClick: () => showToast(t('archivedNotOpenable')),
        t,
        onOpen: indexLabel === undefined ? openSession : jumpToSession,
        onMenu: (event, row) => openMenu(event, {
          kind: 'session',
          id: row.id,
          title: row.title,
          session: row,
          items: sessionMenuItems(row),
        }),
        onArchive: (row) => { void runSessionAction('archive', row) },
        onPin: (row) => { void runSessionAction('pin', row) },
        onUnpin: (row) => { void runSessionAction('unpin', row) },
        onHoverEnter: (event) => {
          if (!features.hoverCard || menu) return
          const owner = ownerOf(session.id)
          const label = owner.kind === 'workspace' && owner.group ? owner.group.title : t('chat')
          scheduleHoverCard(event, {
            title: session.blank ? t('newSession') : (session.title || t('untitled')),
            path: '',
            meta: label + ' · ' + relativeTime(t, session.updatedAt),
          })
        },
        rowRef: indexLabel === undefined ? (node) => {
          if (node) rowRefs.current[session.id] = node
          else delete rowRefs.current[session.id]
        } : undefined,
      })

      const renderGroup = (group) => {
        const open = !collapsedGroups[group.id]
        const count = Math.max(GROUP_LIMIT, groupCounts[group.id] || GROUP_LIMIT)
        const shown = group.members.slice(0, count)
        const remaining = group.members.length - shown.length
        return h('div', { key: group.id, className: 'dswb-group' }, [
          h('div', {
            key: 'h',
            ref: (node) => {
              if (node) groupRefs.current[group.id] = node
              else delete groupRefs.current[group.id]
            },
            className: 'dswb-grouphead'
              + (dragState && dragState.id === group.id ? ' is-dragging' : '')
              + (holdId === group.id ? ' is-holding' : ''),
            role: 'button',
            tabIndex: 0,
            'aria-expanded': open,
            onClick: () => {
              if (suppressClickRef.current) return
              toggleGroup(group.id)
            },
            onPointerDown: (event) => startHold(event, group.id),
            onPointerMove: moveHold,
            onPointerUp: cancelHold,
            onPointerLeave: cancelHold,
            onMouseEnter: (event) => {
              if (!features.hoverCard || menu) return
              scheduleHoverCard(event, {
                title: group.title,
                path: group.path || '',
                meta: group.createdAt ? t('createdAt', { time: formatDateTime(group.createdAt) }) : '',
              })
            },
            onKeyDown: (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                toggleGroup(group.id)
              }
            },
            onContextMenu: (event) => {
              event.preventDefault()
              event.stopPropagation()
              openMenu(event, { kind: 'workspace', id: group.id, title: group.title, group, items: workspaceMenuItems() })
            },
          }, [
            h('span', { key: 'c', className: 'dswb-gchev', 'aria-hidden': true }, h(IconChevron, { open })),
            h('span', { key: 'f', className: 'dswb-gfolder' + (group.running ? ' is-running' : ''), 'aria-hidden': true }, h(FolderIcon, { open })),
            h('span', { key: 't', className: 'dswb-grouptitle', title: features.hoverCard ? undefined : (group.path || group.title) }, group.title),
            h('button', {
              key: 'add-session',
              type: 'button',
              className: 'dswb-iconbtn dswb-hoveronly',
              title: t('newSessionInWorkspace'),
              'aria-label': t('newSessionInWorkspace'),
              onClick: (event) => {
                event.stopPropagation()
                if (actions.startSession) actions.startSession(group.id)
              },
            }, h(IconNewChat, { size: 15 })),
            h('button', {
              key: 'm',
              type: 'button',
              className: 'dswb-secbtn dswb-hoveronly',
              title: t('more'),
              'aria-label': t('more'),
              onClick: (event) => {
                event.stopPropagation()
                const rect = event.currentTarget.getBoundingClientRect()
                openMenu({ clientX: rect.right, clientY: rect.bottom }, {
                  kind: 'workspace', id: group.id, title: group.title, group, items: workspaceMenuItems(),
                })
              },
            }, h(IconEllipsis)),
          ]),
          open ? shown.map((session) => renderRow(session)) : null,
          open && (remaining > 0 || shown.length > GROUP_LIMIT) ? h('div', { key: 'morerow', className: 'dswb-morerow' }, [
            remaining > 0 ? h('button', {
              key: 'more',
              type: 'button',
              className: 'dswb-more',
              onClick: () => setGroupCounts((prev) => ({
                ...prev,
                [group.id]: Math.max(GROUP_LIMIT, count) + GROUP_LIMIT,
              })),
            }, t('expandRest', { n: remaining })) : h('span', { key: 'spacer' }),
            shown.length > GROUP_LIMIT ? h('button', {
              key: 'less',
              type: 'button',
              className: 'dswb-more',
              onClick: () => setGroupCounts((prev) => ({ ...prev, [group.id]: GROUP_LIMIT })),
            }, t('showLess')) : null,
          ]) : null,
        ])
      }

      return h('div', { className: 'dswb-root' + (sortMode === 'manual' ? ' is-manual' : ''), onMouseLeave: clearHoverCard }, [
        h('div', { key: 'scroll', className: 'dswb-scroll', onScroll: clearHoverCard }, [
          loading ? h('div', { key: 'loading', className: 'dswb-empty' }, t('loading')) : null,

          !loading && !searchActive && features.recent && allSessions.length > 0 ? h(React.Fragment, { key: 'recent' }, [
            h(SectionHeader, {
              key: 'h',
              label: t('recent'),
              count: allSessions.length,
              open: sections.recent,
              onToggle: () => toggleSection('recent'),
            }),
            sections.recent ? recent.map((session) => {
              const owner = ownerOf(session.id)
              const label = owner.kind === 'workspace' && owner.group ? owner.group.title : t('chat')
              return renderRow(session, label)
            }) : null,
            sections.recent && (recentRemaining > 0 || recent.length > RECENT_LIMIT) ? h('div', { key: 'morerow', className: 'dswb-morerow flat' }, [
              recentRemaining > 0 ? h('button', {
                key: 'more',
                type: 'button',
                className: 'dswb-more',
                onClick: () => setRecentCount((prev) => Math.max(RECENT_LIMIT, prev || RECENT_LIMIT) + RECENT_LIMIT),
              }, t('expandRest', { n: recentRemaining })) : h('span', { key: 'spacer' }),
              recent.length > RECENT_LIMIT ? h('button', {
                key: 'less',
                type: 'button',
                className: 'dswb-more',
                onClick: () => setRecentCount(RECENT_LIMIT),
              }, t('showLess')) : null,
            ]) : null,
          ]) : null,

          !loading ? h(React.Fragment, { key: 'workspaces' }, [
            searchOpen ? h('div', { key: 'h', className: 'dswb-section dswb-searchhead' }, [
              h('span', { key: 'i', className: 'dswb-mico', 'aria-hidden': true }, h(IconSearch)),
              h('input', {
                key: 'in',
                value: query,
                autoFocus: true,
                placeholder: t('searchSessions'),
                onChange: (event) => setQuery(event.target.value),
                onKeyDown: (event) => {
                  if (event.key === 'Escape') {
                    setQuery('')
                    setSearchOpen(false)
                  }
                },
              }),
              h('button', {
                key: 'x',
                type: 'button',
                className: 'dswb-secbtn',
                title: t('closeSearch'),
                'aria-label': t('closeSearch'),
                onClick: () => {
                  setQuery('')
                  setSearchOpen(false)
                },
              }, '×'),
            ]) : h(SectionHeader, {
              key: 'h',
              label: t('workspaces'),
              count: groups.workspaces.length,
              open: sections.workspaces,
              onToggle: () => toggleSection('workspaces'),
              actions: [
                features.search ? h('button', {
                  key: 'search',
                  type: 'button',
                  className: 'dswb-secbtn',
                  title: t('searchSessions'),
                  'aria-label': t('searchSessions'),
                  onClick: () => {
                    setSections((prev) => (prev.workspaces ? prev : { ...prev, workspaces: true }))
                    setSearchOpen((prev) => {
                      if (prev) setQuery('')
                      return !prev
                    })
                  },
                }, h(IconSearch)) : null,
                features.viewOptions ? h('button', {
                  key: 'view',
                  type: 'button',
                  className: 'dswb-secbtn',
                  title: t('viewOptions'),
                  'aria-label': t('viewOptions'),
                  onClick: (event) => {
                    const rect = event.currentTarget.getBoundingClientRect()
                    openMenu({ clientX: rect.left, clientY: rect.bottom }, {
                      kind: 'view-options',
                      items: [
                        { id: 'sort-manual', label: t('sortManual'), icon: h(IconFlatList), checked: sortMode === 'manual' },
                        { id: 'sort-recent', label: t('sortRecent'), icon: h(IconClock), checked: sortMode === 'recent' },
                        { id: 'arch-hidden', label: t('filterArchivedHidden'), separator: true, checked: archivedFilter === 'hidden' },
                        { id: 'arch-all', label: t('filterArchivedAll'), checked: archivedFilter === 'all' },
                        { id: 'arch-only', label: t('filterArchivedOnly'), checked: archivedFilter === 'only' },
                      ],
                    })
                  },
                }, h(IconSliders)) : null,
                h('button', {
                  key: 'add',
                  type: 'button',
                  ref: workspaceAnchorRef,
                  className: 'dswb-iconbtn',
                  title: t('addWorkspace'),
                  'aria-label': t('addWorkspace'),
                  onClick: () => { void addWorkspace() },
                }, h(IconProjectAdd)),
              ],
            }),
            searchActive ? h('div', { key: 'results' }, searchResults.length === 0
              ? h('div', { key: 'none', className: 'dswb-empty' }, t('noMatches'))
              : searchResults.map((session) => {
                const owner = ownerOf(session.id)
                const label = owner.kind === 'workspace' && owner.group ? owner.group.title : t('chat')
                return renderRow(session, label)
              })) : null,
            !searchActive && sections.workspaces ? groups.workspaces.map((group) => {
              const active = dragState && dragState.overId === group.id && dragState.id !== group.id
              const before = active && dragState.after !== true
              const after = active && dragState.after === true
              return h(React.Fragment, { key: group.id }, [
                before ? h('div', { key: 'drop-before', className: 'dswb-drop-line' }) : null,
                renderGroup(group),
                after ? h('div', { key: 'drop-after', className: 'dswb-drop-line' }) : null,
              ])
            }) : null,
            !searchActive && sections.workspaces && groups.workspaces.length === 0
              ? h('div', { key: 'empty', className: 'dswb-empty' }, t('empty')) : null,
          ]) : null,

          !loading && !searchActive && features.chat ? h(React.Fragment, { key: 'chat' }, [
            h(SectionHeader, {
              key: 'h',
              label: t('chat'),
              count: groups.chat.length,
              open: sections.chat,
              onToggle: () => toggleSection('chat'),
              onContextMenu: (event) => openMenu(event, { kind: 'chat', items: chatMenuItems() }),
              actions: [
                h('button', {
                  key: 'new-chat',
                  type: 'button',
                  className: 'dswb-iconbtn dswb-hoveronly',
                  title: t('newChat'),
                  'aria-label': t('newChat'),
                  onClick: () => { void newChat() },
                }, h(IconNewChat, { size: 15 })),
                h('button', {
                  key: 'm',
                  type: 'button',
                  className: 'dswb-secbtn dswb-hoveronly',
                  title: t('more'),
                  'aria-label': t('more'),
                  onClick: (event) => {
                    const rect = event.currentTarget.getBoundingClientRect()
                    openMenu({ clientX: rect.right, clientY: rect.bottom }, { kind: 'chat', items: chatMenuItems() })
                  },
                }, h(IconEllipsis)),
              ],
            }),
            sections.chat ? groups.chat.map((session) => renderRow(session)) : null,
          ]) : null,
        ]),

        hoverCard ? h('div', {
          key: 'hovercard',
          className: 'dswb-hovercard',
          role: 'tooltip',
          style: { left: hoverCard.left, top: hoverCard.top },
        }, [
          h('div', { key: 't', className: 'dswb-hc-title' }, hoverCard.title),
          hoverCard.path ? h('div', { key: 'p', className: 'dswb-hc-path' }, hoverCard.path) : null,
          hoverCard.meta ? h('div', { key: 'm', className: 'dswb-hc-meta' }, hoverCard.meta) : null,
        ]) : null,

        menu ? h(Menu, {
          key: 'menu',
          menu,
          t,
          onClose: () => setMenu(null),
          onPick: (item) => {
            if (menu.kind === 'workspace' && menu.group) void runWorkspaceAction(item.id, menu.group)
            else if (menu.kind === 'session') void runSessionAction(item.id, menu.session || byId[menu.id] || { id: menu.id })
            else if (menu.kind === 'chat') void runChatAction(item.id)
            else if (menu.kind === 'view-options') {
              if (item.id === 'sort-manual') setSortMode('manual')
              else if (item.id === 'sort-recent') setSortMode('recent')
              else if (item.id === 'arch-hidden') setArchivedFilter('hidden')
              else if (item.id === 'arch-all') setArchivedFilter('all')
              else if (item.id === 'arch-only') setArchivedFilter('only')
            }
            else if (menu.kind === 'workspace-header') {
              if (item.id === 'add-workspace') void addWorkspace()
              else if (item.id === 'toggle-sort') setSortMode(sortMode === 'recent' ? 'manual' : 'recent')
            }
          },
        }) : null,

        dialog ? h(Modal, {
          key: 'dialog',
          title: dialog.type === 'delete-workspace'
            ? t('deleteWorkspaceTitle')
            : t('rename'),
          confirmLabel: dialog.type === 'delete-workspace' ? t('delete') : t('confirm'),
          cancelLabel: t('cancel'),
          danger: dialog.type === 'delete-workspace',
          onCancel: () => setDialog(null),
          onConfirm: () => { void confirmDialog() },
        }, dialog.type === 'delete-workspace'
          ? h('p', null, t('deleteWorkspaceBody'))
          : h('input', {
            autoFocus: true,
            value: dialog.value,
            onChange: (event) => setDialog((prev) => ({ ...prev, value: event.target.value })),
            onKeyDown: (event) => {
              if (event.key === 'Enter') void confirmDialog()
            },
          })) : null,

        typeof renderFactorySlot === 'function' ? h(React.Fragment, { key: 'workspace-picker' },
          renderFactorySlot('workspace.picker', {
            open: workspacePick !== null,
            anchorRef: workspacePick ? workspacePick.anchor : workspaceAnchorRef,
            onPick: (id) => {
              const mode = workspacePick && workspacePick.mode
              setWorkspacePick(null)
              if (!id) return
              if (mode === 'chat') {
                setChatWorkspaceId(id)
                return
              }
              if (actions.openWorkspace) void actions.openWorkspace(id)
            },
            onClose: () => setWorkspacePick(null),
          }, { fallback: null }),
        ) : null,

        toast ? h('div', { key: 'toast', className: 'dswb-toast', role: 'status' }, [
          h('span', { key: 'm' }, toast.message),
          toast.actionLabel ? h('button', {
            key: 'a',
            type: 'button',
            className: 'dswb-toastaction',
            onClick: () => {
              const run = toast.onAction
              setToast(null)
              if (run) void run()
            },
          }, toast.actionLabel) : null,
        ]) : null,
      ])
    }

    /**
     * Composer workspace chip for a blank session: clear it (the first message
     * lands in 聊天) or pick an existing workspace / a folder.
     */
    function ComposerWorkspaceChip(props) {
      const {
        t: translate,
        useSessions,
        useWorkspaces,
        wbOpenWorkspace,
        wbOpenSession,
        wbCreateWorkspace,
        wbPickDirectory,
        wbCreateSession,
      } = props
      const t = typeof translate === 'function' ? translate : (key) => key
      const useSessionsHook = typeof useSessions === 'function' ? useSessions : () => () => undefined
      const useWorkspacesHook = typeof useWorkspaces === 'function' ? useWorkspaces : () => () => undefined
      const [open, setOpen] = useState(false)
      const [anchor, setAnchor] = useState(null)

      const list = useSessionsHook((state) => state)
      const items = useWorkspacesHook((state) => state.items)

      useEffect(() => {
        if (!open) return
        const onDown = (event) => {
          if (event.target && event.target.closest && event.target.closest('.dswb-wsmenu, .dswb-wschip')) return
          setOpen(false)
        }
        const onKey = (event) => {
          if (event.key === 'Escape') setOpen(false)
        }
        document.addEventListener('pointerdown', onDown, true)
        document.addEventListener('keydown', onKey, true)
        return () => {
          document.removeEventListener('pointerdown', onDown, true)
          document.removeEventListener('keydown', onKey, true)
        }
      }, [open])

      const byId = (list && list.byId) || {}
      let currentId
      for (const id of Object.keys(byId)) {
        const row = byId[id]
        if (row && row.retainedBy && (row.retainedBy.mainView || 0) > 0) {
          currentId = id
          break
        }
      }
      const session = currentId === undefined ? undefined : byId[currentId]
      const workspaces = Array.isArray(items) ? items : []
      const current = session === undefined
        ? undefined
        : workspaces.find((workspace) => Array.isArray(workspace.sessionIds) && workspace.sessionIds.includes(currentId))

      if (session === undefined || session.blank !== true) return null

      const choose = async (workspaceId) => {
        setOpen(false)
        try {
          if (workspaceId === null) {
            const created = await wbCreateSession(session.cwd ? { cwd: session.cwd } : {})
            if (created) wbOpenSession(created)
            return
          }
          await wbOpenWorkspace(workspaceId)
        } catch (error) {
          console.warn('[session-sidebar-extended] workspace switch failed', error)
        }
      }

      const pickFolder = async () => {
        setOpen(false)
        try {
          const path = await wbPickDirectory()
          if (!path) return
          const created = await wbCreateWorkspace({ path })
          const id = created && (created.workspaceId || created.id)
          if (id) await wbOpenWorkspace(id)
        } catch (error) {
          console.warn('[session-sidebar-extended] folder pick failed', error)
        }
      }

      const label = current === undefined
        ? t('noWorkspace')
        : (current.title || basename(current.path) || current.workspaceId)

      const menu = open && anchor !== null ? h('div', {
        key: 'menu',
        className: 'dswb-wsmenu',
        role: 'menu',
        style: { left: Math.max(8, anchor.left), bottom: anchor.bottom },
      }, [
        h('button', {
          key: 'none',
          type: 'button',
          role: 'menuitem',
          onClick: () => { void choose(null) },
        }, [
          h('span', { key: 'l' }, t('noWorkspace')),
          current === undefined ? h('span', { key: 'c', className: 'dswb-wscur' }, '✓') : null,
        ]),
        h('div', { key: 'sep1', className: 'dswb-sep' }),
        ...workspaces.map((workspace) => h('button', {
          key: workspace.workspaceId,
          type: 'button',
          role: 'menuitem',
          onClick: () => { void choose(workspace.workspaceId) },
        }, [
          h('span', { key: 'l', className: 'dswb-wsname' }, workspace.title || basename(workspace.path) || workspace.workspaceId),
          current !== undefined && current.workspaceId === workspace.workspaceId
            ? h('span', { key: 'c', className: 'dswb-wscur' }, '✓')
            : null,
        ])),
        h('div', { key: 'sep2', className: 'dswb-sep' }),
        h('button', {
          key: 'pick',
          type: 'button',
          role: 'menuitem',
          onClick: () => { void pickFolder() },
        }, [
          h('span', { key: 'i', className: 'dswb-mico' }, h(FolderIcon, { open: false })),
          h('span', { key: 'l' }, t('pickFolder')),
        ]),
      ]) : null

      return h(React.Fragment, null, [
        h('span', { key: 'chip', className: 'dswb-wschip' + (current === undefined ? ' is-empty' : '') }, [
          current !== undefined ? h('button', {
            key: 'x',
            type: 'button',
            className: 'dswb-wsicobtn',
            title: t('clearWorkspace'),
            'aria-label': t('clearWorkspace'),
            onClick: (event) => {
              event.stopPropagation()
              void choose(null)
            },
          }, '×') : null,
          h('button', {
            key: 't',
            type: 'button',
            className: 'dswb-wsicobtn',
            style: { width: 'auto', padding: '0 2px', gap: '4px', display: 'inline-flex', alignItems: 'center' },
            title: label,
            'aria-haspopup': 'menu',
            'aria-expanded': open,
            onClick: (event) => {
              event.stopPropagation()
              const rect = event.currentTarget.parentElement.getBoundingClientRect()
              setAnchor({ left: rect.left, bottom: window.innerHeight - rect.top + 6 })
              setOpen((prev) => !prev)
            },
          }, [
            h('span', { key: 'n', className: 'dswb-wsname' }, label),
            h('span', { key: 'ch', 'aria-hidden': true }, '▾'),
          ]),
        ]),
        menu,
      ])
    }

    /**
     * A compact "switch this blank session to the chat workspace" control in the
     * composer tool row. The hero's workspace trigger belongs to the shipped
     * conversation UI, so this is the nearest seat a plugin can occupy.
     */
    function ChatSwitchButton(props) {
      const { t: translate, useSessions, useWorkspaces, wbOpenWorkspace } = props
      const t = typeof translate === 'function' ? translate : (key) => key
      const useSessionsHook = typeof useSessions === 'function' ? useSessions : () => () => undefined
      const useWorkspacesHook = typeof useWorkspaces === 'function' ? useWorkspaces : () => () => undefined
      const features = useFeatures()
      const list = useSessionsHook((state) => state)
      const items = useWorkspacesHook((state) => state.items)
      const chatWorkspaceId = storage.read('dswb.chatWorkspace.v1', '')

      const byId = (list && list.byId) || {}
      let currentId
      for (const id of Object.keys(byId)) {
        const row = byId[id]
        if (row && row.retainedBy && (row.retainedBy.mainView || 0) > 0) {
          currentId = id
          break
        }
      }
      const session = currentId === undefined ? undefined : byId[currentId]
      const workspaces = Array.isArray(items) ? items : []
      const chatWorkspace = workspaces.find((workspace) => workspace.workspaceId === chatWorkspaceId)
      const current = session === undefined
        ? undefined
        : workspaces.find((workspace) => Array.isArray(workspace.sessionIds) && workspace.sessionIds.includes(currentId))

      if (!features.composerChatSwitch) return null
      if (session === undefined || session.blank !== true) return null
      if (chatWorkspace === undefined) return null
      if (current !== undefined && current.workspaceId === chatWorkspace.workspaceId) return null

      return h('button', {
        type: 'button',
        className: 'dswb-chattab',
        title: t('switchToChat'),
        'aria-label': t('switchToChat'),
        onClick: () => {
          wbOpenWorkspace(chatWorkspace.workspaceId)
        },
      }, t('chat'))
    }

    const inject = ['slots', 'locale', 'uiWorkspace', 'workspaces', 'sessions', 'shortcuts']

    /** Ask the Host's open-in-app route to open one absolute directory. */
    async function openFolderLocation(path) {
      if (typeof path !== 'string' || path.length === 0) throw new Error('no path')
      const appsResponse = await fetch('open-in-app/apps', { credentials: 'same-origin' })
      if (!appsResponse.ok) throw new Error('apps ' + appsResponse.status)
      const payload = await appsResponse.json()
      const apps = Array.isArray(payload && payload.apps) ? payload.apps : []
      const preferred = apps.includes('explorer') ? 'explorer' : apps[0]
      if (!preferred) throw new Error('no application')
      const response = await fetch('open-in-app/open', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ app: preferred, path }),
      })
      if (!response.ok) throw new Error('open ' + response.status)
    }

    function apply(ctx, hooks) {
      const mountSlot = (slot, callback) => {
        const dispose = ctx.slots.inject(slot, callback)
        if (hooks && typeof hooks.track === 'function') hooks.track(slot, callback, dispose)
        return dispose
      }
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'session-sidebar-extended: dictionaries')

      const uiWorkspace = ctx.get('uiWorkspace')
      const workspaces = ctx.get('workspaces')
      const sessions = ctx.get('sessions')

      const renameSession = async (sessionId, title) => {
        const result = await sessions.using(sessionId, { source: 'workspaceOperation' }, (reference) => reference.binding.session.rename(title))
        if (result && result.ok === false) throw new Error(result.error && result.error.message ? result.error.message : 'rename failed')
      }

      const hostInfo = {
        getSnapshot: () => {
          try {
            return (ctx.remote && ctx.remote.$host) || {}
          } catch {
            return {}
          }
        },
        subscribe: (listener) => ctx.on('connection/reset', listener),
      }

      const injected = () => ({
        wbStart: (workspaceId) => uiWorkspace.startSession(workspaceId),
        wbOpen: (sessionId) => uiWorkspace.openSession(sessionId),
        wbArchive: (sessionId) => uiWorkspace.archiveSession(sessionId),
        wbUnarchive: (sessionId) => uiWorkspace.unarchiveSession(sessionId),
        wbPin: (sessionId) => uiWorkspace.pinSession(sessionId),
        wbUnpin: (sessionId) => uiWorkspace.unpinSession(sessionId),
        wbFork: (sessionId) => uiWorkspace.forkSession(sessionId),
        wbRenameSession: renameSession,
        wbRenameWorkspace: (workspaceId, title) => workspaces.rename(workspaceId, title),
        wbDeleteWorkspace: (workspaceId) => workspaces.delete(workspaceId),
        wbInsertBefore: (workspaceId, beforeId) => workspaces.insertBefore(workspaceId, beforeId),
        wbCreateWorkspace: (input) => workspaces.create(input),
        wbPickDirectory: () => uiWorkspace.pickDirectory(),
        wbOpenFolder: openFolderLocation,
        wbOpenWorkspace: (workspaceId) => uiWorkspace.openWorkspace(workspaceId),
        wbCreateSession: (options) => sessions.create(options),
        wbProvisionChat: async (home) => {
          const readItems = () => {
            const snapshot = workspaces.list && workspaces.list.getSnapshot()
            return snapshot && Array.isArray(snapshot.items) ? snapshot.items : []
          }
          const list = readItems()
          const known = list.find((workspace) => typeof workspace.path === 'string' && /[\\/]\.dsh[\\/]chats$/i.test(workspace.path))
          if (known) return known.workspaceId
          const fallback = list.find((workspace) => typeof workspace.path === 'string' && /[\\/]deepseek-harness[\\/]chats$/i.test(workspace.path))
          if (fallback) return fallback.workspaceId

          let resolvedHome = typeof home === 'string' ? home : ''
          if (!resolvedHome) {
            try {
              const host = ctx.remote && ctx.remote.$host
              if (host && typeof host.home === 'string') resolvedHome = host.home
            } catch {
              resolvedHome = ''
            }
          }
          if (!resolvedHome) return ''

          const separator = resolvedHome.includes('\\') ? '\\' : '/'
          const base = resolvedHome.replace(/[\\/]+$/, '') + separator + '.dsh'
          const directory = base + separator + 'chats'
          const registered = readItems().find((workspace) => typeof workspace.path === 'string' && workspace.path.toLowerCase() === directory.toLowerCase())
          if (registered) return registered.workspaceId

          try {
            const created = await workspaces.create({ path: directory })
            return (created && (created.workspaceId || created.id)) || ''
          } catch (error) {
            try {
              await uiWorkspace.createDirectory(base, 'chats')
              const retried = await workspaces.create({ path: directory })
              return (retried && (retried.workspaceId || retried.id)) || ''
            } catch {
              throw error
            }
          }
        },
        hooks: { shortcuts: ctx.shortcuts.catalog, hostInfo },
      })

      mountSlot('sidebar.workspaces', () => ctx.slots.register({
        name: 'sidebar.workspaces',
        priority: -1,
        locale: NS,
        inject: injected,
      }, WorkbenchSidebar))

      mountSlot('conversation.input.left', () => ctx.slots.register({
        name: 'conversation.input.left',
        id: 'workbench.chat-switch',
        order: 20,
        locale: NS,
        inject: () => ({
          wbOpenWorkspace: (workspaceId) => uiWorkspace.openWorkspace(workspaceId),
        }),
      }, ChatSwitchButton))

          }

    return { inject, apply, FeatureSettings }

    }

    /** Module: createFontModule. */
    function createFontModule(require) {
    const React = require('react');
    const h = React.createElement;

    const PACKAGE = 'font-controller';
    const NS = 'dshFontStudio';
    const THEME_NS = 'ui-theme';
    const SLOT = 'plugins.bundle.config';
    const PANEL_ID = 'font-controller';

    /** The settings field ui-theme persists each official font scope in. */
    const FONT_FIELDS = {
      text: 'textFontFamily',
      code: 'codeFontFamily',
      terminal: 'terminalFontFamily',
    };

    /** Official scopes, in the order the host's own font settings lists them. */
    const ROLES = [
      { id: 'text', title: 'role.text.title', desc: 'role.text.desc' },
      { id: 'code', title: 'role.code.title', desc: 'role.code.desc' },
      { id: 'terminal', title: 'role.terminal.title', desc: 'role.terminal.desc' },
    ];

    const SCRIPTS = ['cjk', 'latin'];
    const SCRIPT_GROUPS = {
      cjk: ['cjkSans', 'cjkSerif'],
      latin: ['sans', 'serif', 'mono'],
    };

    const GROUP_LABELS = {
      cjkSans: { zh: '中文 · 黑体', en: 'Chinese · Sans' },
      cjkSerif: { zh: '中文 · 宋体楷体', en: 'Chinese · Serif' },
      sans: { zh: '西文 · 无衬线', en: 'Latin · Sans' },
      serif: { zh: '西文 · 衬线', en: 'Latin · Serif' },
      mono: { zh: '等宽', en: 'Monospace' },
    };

    /**
     * Built-in font library. `name` is the CSS family name (the English name a
     * Windows or macOS installation actually registers), `zh` the label shown in
     * a Chinese UI, `aliases` alternative family names some installs expose.
     */
    const FONTS = [
      { id: 'ms-yahei', name: 'Microsoft YaHei', zh: '微软雅黑', group: 'cjkSans', aliases: ['微软雅黑', 'Microsoft YaHei UI'] },
      { id: 'dengxian', name: 'DengXian', zh: '等线', group: 'cjkSans', aliases: ['等线'] },
      { id: 'pingfang-sc', name: 'PingFang SC', zh: '苹方', group: 'cjkSans', aliases: ['苹方-简'] },
      { id: 'hiragino-sans-gb', name: 'Hiragino Sans GB', zh: '冬青黑体', group: 'cjkSans', aliases: ['冬青黑体简体中文'] },
      { id: 'heiti-sc', name: 'Heiti SC', zh: '黑体-简', group: 'cjkSans' },
      { id: 'source-han-sans', name: 'Source Han Sans SC', zh: '思源黑体', group: 'cjkSans', aliases: ['Noto Sans CJK SC'] },
      { id: 'noto-sans-sc', name: 'Noto Sans SC', zh: 'Noto Sans 简体中文', group: 'cjkSans' },
      { id: 'harmonyos-sans', name: 'HarmonyOS Sans SC', zh: '鸿蒙黑体', group: 'cjkSans' },
      { id: 'misans', name: 'MiSans', zh: '小米兰亭 Pro', group: 'cjkSans' },
      { id: 'alibaba-puhuiti', name: 'Alibaba PuHuiTi 3.0', zh: '阿里巴巴普惠体', group: 'cjkSans' },
      { id: 'simhei', name: 'SimHei', zh: '黑体', group: 'cjkSans', aliases: ['黑体'] },
      { id: 'wqy-micro-hei', name: 'WenQuanYi Micro Hei', zh: '文泉驿微米黑', group: 'cjkSans' },

      { id: 'simsun', name: 'SimSun', zh: '宋体', group: 'cjkSerif', aliases: ['宋体'] },
      { id: 'nsimsun', name: 'NSimSun', zh: '新宋体', group: 'cjkSerif' },
      { id: 'songti-sc', name: 'Songti SC', zh: '宋体-简', group: 'cjkSerif' },
      { id: 'st-song', name: 'STSong', zh: '华文宋体', group: 'cjkSerif' },
      { id: 'fangsong', name: 'FangSong', zh: '仿宋', group: 'cjkSerif', aliases: ['仿宋_GB2312', 'FangSong_GB2312'] },
      { id: 'kaiti', name: 'KaiTi', zh: '楷体', group: 'cjkSerif', aliases: ['楷体_GB2312', 'KaiTi_GB2312'] },
      { id: 'st-kaiti', name: 'STKaiti', zh: '华文楷体', group: 'cjkSerif' },
      { id: 'source-han-serif', name: 'Source Han Serif SC', zh: '思源宋体', group: 'cjkSerif', aliases: ['Noto Serif CJK SC'] },
      { id: 'noto-serif-sc', name: 'Noto Serif SC', zh: 'Noto Serif 简体中文', group: 'cjkSerif' },

      { id: 'segoe-ui', name: 'Segoe UI', group: 'sans' },
      { id: 'arial', name: 'Arial', group: 'sans' },
      { id: 'helvetica-neue', name: 'Helvetica Neue', group: 'sans' },
      { id: 'helvetica', name: 'Helvetica', group: 'sans' },
      { id: 'inter', name: 'Inter', group: 'sans' },
      { id: 'roboto', name: 'Roboto', group: 'sans' },
      { id: 'calibri', name: 'Calibri', group: 'sans' },
      { id: 'verdana', name: 'Verdana', group: 'sans' },
      { id: 'tahoma', name: 'Tahoma', group: 'sans' },
      { id: 'trebuchet', name: 'Trebuchet MS', group: 'sans' },
      { id: 'candara', name: 'Candara', group: 'sans' },
      { id: 'corbel', name: 'Corbel', group: 'sans' },
      { id: 'optima', name: 'Optima', group: 'sans' },
      { id: 'futura', name: 'Futura', group: 'sans' },
      { id: 'century-gothic', name: 'Century Gothic', group: 'sans' },
      { id: 'avenir-next', name: 'Avenir Next', group: 'sans' },
      { id: 'gill-sans', name: 'Gill Sans', group: 'sans' },
      { id: 'open-sans', name: 'Open Sans', group: 'sans' },
      { id: 'lato', name: 'Lato', group: 'sans' },
      { id: 'noto-sans', name: 'Noto Sans', group: 'sans' },
      { id: 'ubuntu', name: 'Ubuntu', group: 'sans' },

      { id: 'georgia', name: 'Georgia', group: 'serif' },
      { id: 'times-new-roman', name: 'Times New Roman', group: 'serif' },
      { id: 'cambria', name: 'Cambria', group: 'serif' },
      { id: 'constantia', name: 'Constantia', group: 'serif' },
      { id: 'garamond', name: 'Garamond', group: 'serif' },
      { id: 'palatino', name: 'Palatino Linotype', group: 'serif', aliases: ['Palatino', 'Book Antiqua'] },
      { id: 'baskerville', name: 'Baskerville', group: 'serif' },
      { id: 'didot', name: 'Didot', group: 'serif' },
      { id: 'noto-serif', name: 'Noto Serif', group: 'serif' },

      { id: 'cascadia-code', name: 'Cascadia Code', group: 'mono' },
      { id: 'cascadia-mono', name: 'Cascadia Mono', group: 'mono' },
      { id: 'consolas', name: 'Consolas', group: 'mono' },
      { id: 'courier-new', name: 'Courier New', group: 'mono' },
      { id: 'lucida-console', name: 'Lucida Console', group: 'mono' },
      { id: 'menlo', name: 'Menlo', group: 'mono' },
      { id: 'monaco', name: 'Monaco', group: 'mono' },
      { id: 'sf-mono', name: 'SF Mono', group: 'mono' },
      { id: 'jetbrains-mono', name: 'JetBrains Mono', group: 'mono' },
      { id: 'fira-code', name: 'Fira Code', group: 'mono' },
      { id: 'source-code-pro', name: 'Source Code Pro', group: 'mono' },
      { id: 'ibm-plex-mono', name: 'IBM Plex Mono', group: 'mono' },
      { id: 'roboto-mono', name: 'Roboto Mono', group: 'mono' },
      { id: 'ubuntu-mono', name: 'Ubuntu Mono', group: 'mono' },
      { id: 'dejavu-sans-mono', name: 'DejaVu Sans Mono', group: 'mono' },
      { id: 'noto-sans-mono', name: 'Noto Sans Mono', group: 'mono' },
      { id: 'sarasa-mono', name: 'Sarasa Mono SC', zh: '更纱黑体', group: 'mono', aliases: ['更纱黑体'] },
    ];

    for (const font of FONTS) {
      font.search = [font.name, font.zh || '', (font.aliases || []).join(' '), GROUP_LABELS[font.group].zh, GROUP_LABELS[font.group].en]
        .join(' ')
        .toLowerCase();
    }

    /**
     * Release notes, newest first. Rendered as `时间 | 标题` followed by one line
     * per change; keep each entry to a couple of short lines.
     */
    const CHANGELOG = [
      {
        time: '2026-11-24 10:05',
        title: '页面样式对齐官方',
        items: [
          '字体页面改用官方的页面骨架：20px 标题 + 13px 说明、右侧操作、960px 内容列、32px 栅格间距',
          '去掉页面里的版本号、包名与重复标题，操作按钮收进标题行',
        ],
      },
      {
        time: '2026-11-24 09:40',
        title: '更名为「字体控制」',
        items: [
          '插件名改为「字体控制」，包名改为 font-controller',
          '侧栏入口、页面标题与插件列表同步更新',
        ],
      },
      {
        time: '2026-11-23 21:05',
        title: '恢复默认并停用',
        items: [
          '页面右上角及插件详情页新增「恢复默认并停用」按钮（二次点击确认），停用插件的同时自动重置字体设置',
          '原生启用开关逻辑保持不变，仅停用插件而不清空配置',
        ],
      },
      {
        time: '2026-11-23 20:52',
        title: '表格化布局与新图标',
        items: [
          '字体配置改为表格布局，三个分区同屏对齐，单行重置移至操作列',
          '重绘蓝底白字 Aa 插件图标，优化小尺寸下的清晰度',
        ],
      },
      {
        time: '2026-11-23 20:35',
        title: '侧栏独立入口',
        items: [
          '侧栏新增「字体」独立入口，支持直接进入字体管理页',
          '恢复原始插件图标',
        ],
      },
      {
        time: '2026-11-23 20:26',
        title: '界面精简',
        items: [
          '精简顶部操作栏，合并搜索与筛选条件',
          '更新日志改为默认折叠，点击展开',
        ],
      },
      {
        time: '2026-11-23 20:10',
        title: '新增更新日志',
        items: [
          '插件详情页底部新增更新日志模块，支持中英文切换',
        ],
      },
      {
        time: '2026-11-23 20:04',
        title: '支持中英文字体独立配置',
        items: [
          '各分区拆分为「中文 / 西文」独立下拉选框',
          '自动处理字体回退顺序（西文优先），避免中文字体自带的西文字形覆盖西文字体设置',
          '兼容保留不在内置字体库中的自定义字体',
        ],
      },
      {
        time: '2026-11-23 19:47',
        title: '交互与检测优化',
        items: [
          '下拉菜单改为行内展开，修复详情页容器裁切及列表滚动问题',
          '新增「仅已安装」筛选与字体安装状态检测，未安装字体给出提示',
        ],
      },
      {
        time: '2026-11-23 19:19',
        title: '首个版本',
        items: [
          '支持按「界面与对话 / 代码 / 终端」三个分区独立配置字体',
          '内置 69 款常见中英文字体，支持关键字搜索',
          '配置实时生效，与系统设置双向同步',
        ],
      },
    ];
    const ZH = {
      'title': '字体配置',
      'subtitle': '按使用场景集中管理，所有字体设置可在同一屏幕完成。',
      'appTitle': '字体控制',
      'appDesc': '为界面、代码和终端分别配置中文与西文字体，选择后立即生效。',
      'search': '搜索字体',
      'searchPlaceholder': '搜索字体名称，例如 微软雅黑、思源、Mono…',
      'clear': '清除搜索',
      'dismiss': '关闭提示',
      'scopeColumn': '使用范围',
      'cjkColumn': '中文字体',
      'latinColumn': '西文字体',
      'actionColumn': '操作',
      'cjkLibrary': '中文字体库',
      'latinLibrary': '西文字体库',
      'panelCount': '{count} 款 · 本机 {installed}',
      'menuMatches': '{count} 个匹配',
      'installedOnly': '仅已安装',
      'installedOnlyTitle': '只列出本机已安装的字体',
      'systemDefault': '系统默认',
      'systemDefaultHint': '跟随 DSH',
      'notInstalled': '未安装',
      'noMatch': '没有找到匹配的字体',
      'noMatchHint': '换个关键字试试，例如「黑体」「Serif」「Mono」',
      'missingNotice': '本机未安装「{name}」，对应分区会回退到默认字体；装好该字体后自动生效。',
      'resetShort': '重置',
      'reset': '恢复默认',
      'resetAll': '全部恢复默认',
      'resetAndDisable': '恢复默认并停用',
      'resetAndDisableConfirm': '确认恢复并停用',
      'resetAndDisableBusy': '正在停用…',
      'resetAndDisableTitle': '清空三个分区的字体设置，然后停用本插件',
      'resetAndDisableFailed': '停用失败：{message}',
      'resetAndDisableNoApi': '当前环境不支持从界面停用插件',
      'role.text.title': '界面与对话',
      'role.text.desc': '侧栏、设置、消息正文与输入框',
      'role.code.title': '代码',
      'role.code.desc': '代码块、行内代码与工具输出',
      'role.terminal.title': '终端',
      'role.terminal.desc': '侧栏底部的终端',
      'changelog': '更新日志',
      'changelogCount': '{count} 条更新',
      'panel': '字体控制',
      'script.cjk': '中文',
      'script.latin': '西文',
      'group.cjkSans': '中文 · 黑体',
      'group.cjkSerif': '中文 · 宋体楷体',
      'group.sans': '西文 · 无衬线',
      'group.serif': '西文 · 衬线',
      'group.mono': '等宽',
    };

    const EN = {
      'title': 'Font settings',
      'subtitle': 'Every font scope in one place, on a single screen.',
      'appTitle': 'Font Controller',
      'appDesc': 'Set Chinese and Latin typefaces for the interface, code, and terminal. Changes apply immediately.',
      'search': 'Search fonts',
      'searchPlaceholder': 'Search fonts, e.g. YaHei, Source Han, Mono…',
      'clear': 'Clear search',
      'dismiss': 'Dismiss',
      'scopeColumn': 'Scope',
      'cjkColumn': 'Chinese font',
      'latinColumn': 'Latin font',
      'actionColumn': 'Actions',
      'cjkLibrary': 'Chinese fonts',
      'latinLibrary': 'Latin fonts',
      'panelCount': '{count} fonts · {installed} here',
      'menuMatches': '{count} matches',
      'installedOnly': 'Installed only',
      'installedOnlyTitle': 'List only fonts installed on this device',
      'systemDefault': 'System default',
      'systemDefaultHint': 'Follow DSH',
      'notInstalled': 'Not installed',
      'noMatch': 'No matching font',
      'noMatchHint': 'Try another keyword, such as "sans", "serif", or "mono".',
      'missingNotice': '"{name}" is not installed on this device, so the matching scope falls back to the default font. It applies as soon as the font is installed.',
      'resetShort': 'Reset',
      'reset': 'Reset to default',
      'resetAll': 'Reset all',
      'resetAndDisable': 'Reset and disable',
      'resetAndDisableConfirm': 'Confirm reset & disable',
      'resetAndDisableBusy': 'Disabling…',
      'resetAndDisableTitle': 'Clear all font settings, then disable this plugin.',
      'resetAndDisableFailed': 'Could not disable: {message}',
      'resetAndDisableNoApi': 'This environment cannot disable a plugin from the UI.',
      'role.text.title': 'Interface & conversation',
      'role.text.desc': 'Sidebar, settings, message text, and the composer',
      'role.code.title': 'Code',
      'role.code.desc': 'Code blocks, inline code, and tool output',
      'role.terminal.title': 'Terminal',
      'role.terminal.desc': 'The terminal at the foot of the sidebar',
      'changelog': 'Changelog',
      'changelogCount': '{count} updates',
      'panel': 'Fonts',
      'script.cjk': 'Chinese',
      'script.latin': 'Latin',
      'group.cjkSans': 'Chinese · Sans',
      'group.cjkSerif': 'Chinese · Serif',
      'group.sans': 'Latin · Sans',
      'group.serif': 'Latin · Serif',
      'group.mono': 'Monospace',
    };

    const CSS = `
.fsx-root{--fsx-fg:var(--dsw-alias-label-primary,#1f2329);--fsx-fg2:var(--dsw-alias-label-secondary,#61666d);--fsx-line:var(--dsw-alias-border-l2,rgba(0,0,0,.12));--fsx-line-strong:var(--dsw-alias-border-l1,rgba(0,0,0,.08));--fsx-brand:var(--dsw-alias-brand-primary,#2f6bff);--fsx-warn:var(--dsw-alias-state-warn-primary,#b87700);--fsx-fill:var(--dsw-alias-bg-layer-1,#fff);--fsx-fill2:var(--dsw-alias-bg-layer-2,#f5f6f8);display:flex;flex-direction:column;gap:16px;color:var(--fsx-fg);font-size:13px;line-height:20px}
.fsx-root.is-page{gap:16px}
.fsx-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;min-width:0}
.fsx-head-text{min-width:0}
.fsx-title{margin:0;font-size:14px;font-weight:500;line-height:22px}
.fsx-sub{margin:2px 0 0;color:var(--fsx-fg2);font-size:12px;line-height:18px}
.fsx-link{flex:none;display:inline-flex;align-items:center;gap:6px;border:none;background:transparent;color:var(--fsx-brand);font:inherit;font-size:12px;line-height:18px;padding:5px 8px;margin-top:-2px;margin-right:-8px;border-radius:7px;cursor:pointer;white-space:nowrap}
.fsx-link:hover:not(:disabled){background:color-mix(in srgb,var(--fsx-brand) 10%,transparent)}
.fsx-link:disabled{opacity:.4;cursor:default}
.fsx-link-icon{display:inline-flex}
.fsx-toolbar{display:flex;align-items:center;gap:10px}
.fsx-search{position:relative;flex:1;min-width:0;display:flex;align-items:center}
.fsx-search-icon{position:absolute;left:14px;display:inline-flex;color:var(--fsx-fg2);pointer-events:none}
.fsx-input{width:100%;height:44px;box-sizing:border-box;padding:0 38px 0 40px;border-radius:10px;border:.5px solid var(--fsx-line);background:var(--fsx-fill);color:var(--fsx-fg);font:inherit;font-size:13px;line-height:20px;outline:none;appearance:none;-webkit-appearance:none;transition:border-color .15s ease,box-shadow .15s ease}
.fsx-input::-webkit-search-cancel-button,.fsx-input::-webkit-search-decoration{-webkit-appearance:none;display:none}
.fsx-input::placeholder{color:var(--fsx-fg2)}
.fsx-input:hover{border-color:var(--fsx-line-strong)}
.fsx-input:focus{border-color:var(--fsx-brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--fsx-brand) 16%,transparent)}
.fsx-clear{position:absolute;right:8px;width:26px;height:26px;border:none;border-radius:7px;background:transparent;color:var(--fsx-fg2);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0}
.fsx-clear:hover{background:color-mix(in srgb,var(--fsx-fg) 8%,transparent);color:var(--fsx-fg)}
.fsx-toggle{flex:none;display:inline-flex;align-items:center;gap:7px;height:44px;box-sizing:border-box;padding:0 14px;border-radius:10px;border:.5px solid var(--fsx-line);background:var(--fsx-fill);color:var(--fsx-fg2);font:inherit;font-size:13px;line-height:20px;cursor:pointer;white-space:nowrap;transition:border-color .15s ease,background .15s ease,color .15s ease}
.fsx-toggle:hover{border-color:var(--fsx-line-strong);background:var(--fsx-fill2)}
.fsx-toggle.is-on{border-color:color-mix(in srgb,var(--fsx-brand) 55%,transparent);background:color-mix(in srgb,var(--fsx-brand) 10%,transparent);color:var(--fsx-brand)}
.fsx-toggle:focus-visible{outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--fsx-brand) 16%,transparent)}
.fsx-table{border:.5px solid var(--fsx-line);border-radius:12px;overflow:hidden}
.fsx-thead{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr) minmax(0,1fr) 96px;gap:16px;align-items:center;padding:10px 18px;background:var(--fsx-fill2);color:var(--fsx-fg2);font-size:12px;line-height:18px;border-bottom:.5px solid var(--fsx-line)}
.fsx-trow{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr) minmax(0,1fr) 96px;gap:16px;align-items:center;padding:14px 18px;border-bottom:.5px solid var(--fsx-line)}
.fsx-group:last-child .fsx-trow{border-bottom:none}
.fsx-group[data-open="true"] .fsx-trow{border-bottom:none}
.fsx-scope-cell{display:flex;align-items:center;gap:12px;min-width:0}
.fsx-scope-icon{flex:none;display:inline-flex;color:var(--fsx-fg2)}
.fsx-scope-text{min-width:0;display:flex;flex-direction:column;gap:1px}
.fsx-scope-name{font-size:14px;font-weight:500;line-height:20px}
.fsx-scope-desc{color:var(--fsx-fg2);font-size:12px;line-height:18px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fsx-cell{min-width:0}
.fsx-cell-label{display:none;color:var(--fsx-fg2);font-size:11px;line-height:16px;margin-bottom:4px}
.fsx-select{display:flex;align-items:center;gap:8px;width:100%;height:44px;box-sizing:border-box;padding:0 10px 0 13px;border-radius:10px;border:.5px solid var(--fsx-line);background:var(--fsx-fill);color:var(--fsx-fg);font:inherit;font-size:13px;line-height:20px;text-align:left;cursor:pointer;transition:border-color .15s ease,box-shadow .15s ease,background .15s ease}
.fsx-select:hover{border-color:var(--fsx-line-strong);background:var(--fsx-fill)}
.fsx-select[aria-expanded="true"]{border-color:var(--fsx-brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--fsx-brand) 16%,transparent)}
.fsx-select:focus-visible{outline:none;border-color:var(--fsx-brand);box-shadow:0 0 0 3px color-mix(in srgb,var(--fsx-brand) 16%,transparent)}
.fsx-select-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fsx-select-name.is-default{color:var(--fsx-fg2)}
.fsx-chevron{flex:none;display:inline-flex;color:var(--fsx-fg2);transition:transform .15s ease}
.fsx-select[aria-expanded="true"] .fsx-chevron{transform:rotate(180deg)}
.fsx-action-cell{display:flex;justify-content:flex-start}
.fsx-row-reset{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 8px;margin-left:-8px;border:none;border-radius:8px;background:transparent;color:var(--fsx-fg2);font:inherit;font-size:12px;line-height:18px;cursor:pointer;white-space:nowrap}
.fsx-row-reset:hover:not(:disabled){background:color-mix(in srgb,var(--fsx-fg) 7%,transparent);color:var(--fsx-fg)}
.fsx-row-reset:disabled{opacity:.4;cursor:default}
.fsx-row-reset-icon{display:inline-flex}
.fsx-tpanel{background:var(--fsx-fill2);border-bottom:.5px solid var(--fsx-line);padding:2px 14px 14px}
.fsx-group:last-child .fsx-tpanel{border-bottom:none}
.fsx-panel-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 4px 8px;color:var(--fsx-fg2);font-size:11px;line-height:16px;letter-spacing:.02em}
.fsx-list{position:relative;overflow-y:auto;overscroll-behavior:contain;max-height:300px;padding:6px;border:.5px solid var(--fsx-line);border-radius:10px;background:var(--fsx-fill);scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--fsx-fg) 26%,transparent) transparent}
.fsx-list::-webkit-scrollbar{width:10px;height:10px}
.fsx-list::-webkit-scrollbar-track{background:transparent}
.fsx-list::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--fsx-fg) 24%,transparent);border:3px solid transparent;background-clip:content-box;border-radius:8px}
.fsx-list::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--fsx-fg) 42%,transparent);border:3px solid transparent;background-clip:content-box}
.fsx-group-label{position:sticky;top:-1px;z-index:1;padding:7px 8px 4px;color:var(--fsx-fg2);font-size:11px;line-height:16px;background:var(--fsx-fill)}
.fsx-optgroup+.fsx-optgroup{margin-top:2px}
.fsx-opt{display:flex;align-items:center;gap:10px;width:100%;min-height:34px;box-sizing:border-box;padding:5px 8px;border:none;border-radius:8px;background:transparent;color:var(--fsx-fg);font:inherit;font-size:13px;line-height:20px;text-align:left;cursor:pointer}
.fsx-opt:hover,.fsx-opt[data-hl="true"]{background:color-mix(in srgb,var(--fsx-fg) 7%,transparent)}
.fsx-opt[aria-selected="true"]{background:color-mix(in srgb,var(--fsx-brand) 10%,transparent)}
.fsx-opt.is-missing .fsx-opt-name,.fsx-opt.is-missing .fsx-opt-sample{opacity:.6}
.fsx-opt-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fsx-opt-sample{flex:none;width:84px;text-align:right;color:var(--fsx-fg2);font-size:12px;line-height:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fsx-opt-missing{flex:none;color:var(--fsx-fg2);opacity:.8;font-size:10px;line-height:16px;white-space:nowrap}
.fsx-opt-check{flex:none;color:var(--fsx-brand);display:inline-flex}
.fsx-empty{padding:22px 12px 24px;text-align:center}
.fsx-empty-title{color:var(--fsx-fg);font-size:13px;line-height:20px}
.fsx-empty-hint{margin-top:4px;color:var(--fsx-fg2);font-size:12px;line-height:18px}
.fsx-notice{display:flex;align-items:flex-start;gap:8px;padding:9px 10px;border-radius:8px;background:color-mix(in srgb,var(--fsx-warn) 12%,transparent);color:var(--fsx-warn);font-size:12px;line-height:18px}
.fsx-notice-icon{flex:none;display:inline-flex;margin-top:1px}
.fsx-notice-text{flex:1;min-width:0}
.fsx-notice-close{flex:none;width:22px;height:22px;border:none;border-radius:6px;background:transparent;color:inherit;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;padding:0;opacity:.75}
.fsx-notice-close:hover{opacity:1;background:color-mix(in srgb,var(--fsx-warn) 16%,transparent)}
@media (max-width:760px){
  .fsx-thead{display:none}
  .fsx-trow{display:flex;flex-direction:column;align-items:stretch;gap:10px;padding:16px 16px}
  .fsx-cell-label{display:block}
  .fsx-action-cell{justify-content:flex-end;margin-top:2px}
  .fsx-scope-cell{gap:10px}
  .fsx-row-reset{margin-left:0}
  .fsx-sub{display:none}
  .fsx-notice{margin-top:2px}
}
`;

    const CHANGELOG_CSS = `
.fsx-cl{--fsx-fg:var(--dsw-alias-label-primary,#1f2329);--fsx-fg2:var(--dsw-alias-label-secondary,#61666d);--fsx-line:var(--dsw-alias-border-l2,rgba(0,0,0,.12));display:flex;flex-direction:column;color:var(--fsx-fg);font-size:13px;line-height:20px}
.fsx-cl-toggle{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:8px 10px;margin:0 -10px;border:none;border-radius:8px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.fsx-cl-toggle:hover{background:color-mix(in srgb,var(--fsx-fg) 5%,transparent)}
.fsx-cl-toggle:focus-visible{outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary,#2f6bff) 18%,transparent)}
.fsx-cl-title{flex:none;font-size:14px;font-weight:500;line-height:20px}
.fsx-cl-count{flex:1;color:var(--fsx-fg2);font-size:12px;line-height:18px}
.fsx-cl-chevron{flex:none;display:inline-flex;color:var(--fsx-fg2);transition:transform .15s ease}
.fsx-cl-toggle[aria-expanded="true"] .fsx-cl-chevron{transform:rotate(180deg)}
.fsx-cl-list{display:flex;flex-direction:column;padding:4px 0 0}
.fsx-cl-entry{display:flex;flex-direction:column;gap:6px;padding:12px 0;border-bottom:.5px solid var(--fsx-line)}
.fsx-cl-entry:last-child{border-bottom:none;padding-bottom:2px}
.fsx-cl-entry-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.fsx-cl-name{font-size:13px;font-weight:500;line-height:20px}
.fsx-cl-time{color:var(--fsx-fg2);font-size:12px;line-height:18px;font-variant-numeric:tabular-nums}
.fsx-cl-sep{color:var(--fsx-fg2);opacity:.6;font-size:12px;line-height:18px}
.fsx-cl-items{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:2px}
.fsx-cl-items li{position:relative;padding-left:13px;color:var(--fsx-fg2);font-size:12px;line-height:18px}
.fsx-cl-items li::before{content:'-';position:absolute;left:1px;top:0;color:var(--fsx-fg2);opacity:.65}
`;

    const PAGE_CSS = `
.fsp-page{height:100%;box-sizing:border-box;overflow-y:auto;display:flex;flex-direction:column;align-items:center;padding:0 clamp(24px,4vw,48px) 48px;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#1f2329)}
.fsp-inner{width:100%;max-width:960px;display:flex;flex-direction:column;gap:32px}
.fsp-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-top:28px}
.fsp-head-text{min-width:0}
.fsp-title{margin:0;font-size:20px;font-weight:500;line-height:28px}
.fsp-intro{margin:4px 0 0;color:var(--dsw-alias-label-secondary,#61666d);font-size:13px;line-height:20px}
.fsp-actions{flex:none;display:flex;align-items:center;gap:8px;padding-top:2px}
.fsp-log{padding-top:16px;border-top:.5px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))}
@media (max-width:560px){.fsp-head{padding-top:20px}}
`;

    const ACTION_CSS = `
.fsxr{display:inline-flex;align-items:center;gap:8px;min-width:0}
.fsxr-btn{display:inline-flex;align-items:center;gap:6px;height:32px;box-sizing:border-box;padding:0 12px;border-radius:8px;border:.5px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));background:transparent;color:var(--dsw-alias-label-primary,#1f2329);font:inherit;font-size:12px;line-height:18px;cursor:pointer;white-space:nowrap;transition:border-color .15s ease,background .15s ease,color .15s ease}
.fsxr-btn:hover:not(:disabled){border-color:var(--dsw-alias-border-l1,rgba(0,0,0,.08));background:color-mix(in srgb,var(--dsw-alias-label-primary,#1f2329) 6%,transparent)}
.fsxr-btn.is-confirm{border-color:var(--dsw-alias-state-warn-primary,#b87700);color:var(--dsw-alias-state-warn-primary,#b87700)}
.fsxr-btn:disabled{opacity:.6;cursor:default}
.fsxr-btn:focus-visible{outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary,#2f6bff) 18%,transparent)}
.fsxr-icon{display:inline-flex}
.fsxr-error{color:var(--dsw-alias-state-error-primary,#d93026);font-size:12px;line-height:18px;max-width:260px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
`;

    const ICON_SEARCH = h('svg', {
      width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('circle', { cx: 11, cy: 11, r: 7 }), h('path', { d: 'm20 20-3.4-3.4' }));

    const ICON_CHEVRON = h('svg', {
      width: 12, height: 12, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('path', { d: 'm6 9 6 6 6-6' }));

    const ICON_CHECK = h('svg', {
      width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('path', { d: 'm5 12.5 4.2 4.2L19 7' }));

    const ICON_RESET = h('svg', {
      width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('path', { d: 'M3.5 4.5v5h5' }), h('path', { d: 'M4.1 14a8.5 8.5 0 1 0 2-6.3L3.5 10' }));

    const ICON_CLOSE = h('svg', {
      width: 13, height: 13, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 2, strokeLinecap: 'round', 'aria-hidden': 'true',
    }, h('path', { d: 'M6 6l12 12M18 6 6 18' }));

    const ICON_FILTER = h('svg', {
      width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('path', { d: 'M4 6h16M7 12h10M10 18h4' }));

    const ICON_WARN = h('svg', {
      width: 13, height: 13, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('path', { d: 'M12 4 2.8 20h18.4z' }), h('path', { d: 'M12 10v4.2' }), h('circle', { cx: 12, cy: 17.2, r: 0.9, fill: 'currentColor', stroke: 'none' }));

    const ICON_POWER = h('svg', {
      width: 13, height: 13, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('path', { d: 'M12 3v9' }), h('path', { d: 'M6.6 6.6a8 8 0 1 0 10.8 0' }));

    const ICON_MONITOR = h('svg', {
      width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('rect', { x: 3, y: 4.5, width: 18, height: 12, rx: 2 }), h('path', { d: 'M9 20h6' }), h('path', { d: 'M12 16.5V20' }));

    const ICON_CODE = h('svg', {
      width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('path', { d: 'm8 8-4 4 4 4' }), h('path', { d: 'm16 8 4 4-4 4' }), h('path', { d: 'm13.6 6-3.2 12' }));

    const ICON_TERMINAL = h('svg', {
      width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    }, h('path', { d: 'm5 7 5 5-5 5' }), h('path', { d: 'M12.5 17H19' }));

    const SCOPE_ICONS = {
      text: ICON_MONITOR,
      code: ICON_CODE,
      terminal: ICON_TERMINAL,
    };

    /** The font controller mark: a stroked “Aa” pair, legible down to 16px. */
    function AaMark(props) {
      const size = props && typeof props.size === 'number' ? props.size : 18;
      const color = props && props.color ? props.color : 'currentColor';
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': 'true',
      },
        h('g', { stroke: color, strokeWidth: 2.3, strokeLinecap: 'round', strokeLinejoin: 'round' },
          h('path', { d: 'M2.8 18.2 7.2 5.8 11.6 18.2' }),
          h('path', { d: 'M4.3 13.9h5.8' }),
          h('circle', { cx: 18.1, cy: 15, r: 3 }),
          h('path', { d: 'M21.1 12v6.2' }),
        ),
      );
    }

    // ------------------------------------------------------------------ helpers

    function isChinese(localeId) {
      return String(localeId || '').toLowerCase().indexOf('zh') === 0;
    }

    /** Split a CSS font-family list into bare family names. */
    function parseFamilies(list) {
      if (!list) return [];
      return String(list)
        .split(',')
        .map((name) => name.trim().replace(/^["']+/, '').replace(/["']+$/, '').trim())
        .filter((name) => name !== '');
    }

    function findFont(name) {
      if (!name) return null;
      const needle = name.toLowerCase();
      for (const font of FONTS) {
        if (font.name.toLowerCase() === needle) return font;
        for (const alias of font.aliases || []) if (alias.toLowerCase() === needle) return font;
      }
      return null;
    }

    function isCjkGroup(group) {
      return group === 'cjkSans' || group === 'cjkSerif';
    }

    function displayName(font, chinese) {
      return chinese && font.zh ? font.zh : font.name;
    }

    function cssStack(font) {
      const generic = font.group === 'mono' ? 'monospace' : font.group === 'serif' || font.group === 'cjkSerif' ? 'serif' : 'sans-serif';
      return '"' + font.name + '", ' + generic;
    }

    function sampleFor(font) {
      if (font.group === 'mono') return 'Aa 0O';
      if (isCjkGroup(font.group)) return '永 和 Aa';
      return 'Aa Bb 123';
    }

    /**
     * Split one stored font list into the Chinese family, the Latin family, and
     * any entry the built-in library does not know (kept verbatim, appended last
     * so a manual entry is never silently dropped).
     */
    function splitByScript(list) {
      const result = { cjk: '', latin: '', extras: [] };
      for (const name of parseFamilies(list)) {
        const font = findFont(name);
        if (font && isCjkGroup(font.group) && result.cjk === '') {
          result.cjk = name;
          continue;
        }
        if (font && !isCjkGroup(font.group) && result.latin === '') {
          result.latin = name;
          continue;
        }
        result.extras.push(name);
      }
      return result;
    }

    /** Latin first, then Chinese, so Latin glyphs win and CJK falls through to the Chinese face. */
    function composeFamilies(parts) {
      const names = [];
      if (parts.latin) names.push(parts.latin);
      if (parts.cjk && parts.cjk !== parts.latin) names.push(parts.cjk);
      for (const extra of parts.extras || []) if (names.indexOf(extra) < 0) names.push(extra);
      return names.join(', ');
    }

    function fontsByScript(fonts, script) {
      const groups = SCRIPT_GROUPS[script];
      return fonts.filter((font) => groups.indexOf(font.group) >= 0);
    }

    function groupLabel(group, chinese) {
      return chinese ? GROUP_LABELS[group].zh : GROUP_LABELS[group].en;
    }

    function filterFonts(query, base) {
      const needle = query.trim().toLowerCase();
      if (!needle) return base;
      return base.filter((font) => font.search.indexOf(needle) >= 0);
    }

    /** Probe whether the browser can render a family, using generic families as the baseline. */
    function detectFont(font) {
      try {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) return true;
        const sample = 'mmmmmmmmmmlli WWW 0123 中文字体测试';
        const families = [font.name].concat(font.aliases || []);
        for (const base of ['monospace', 'serif', 'sans-serif']) {
          context.font = '72px ' + base;
          const baseline = context.measureText(sample).width;
          for (const family of families) {
            context.font = '72px "' + String(family).replace(/"/g, '') + '", ' + base;
            if (Math.abs(context.measureText(sample).width - baseline) > 0.05) return true;
          }
        }
        return false;
      } catch (error) {
        return true;
      }
    }

    function detectAll() {
      const result = {};
      for (const font of FONTS) result[font.id] = detectFont(font);
      return result;
    }

    function buildOptions(fonts, query, chinese, groupIds) {
      const flat = [];
      if (!query.trim()) flat.push({ type: 'default' });
      for (const font of fonts) flat.push({ type: 'font', font });

      const groups = [];
      if (query.trim()) {
        groups.push({
          label: null,
          items: flat.map((option, index) => ({ option, index })),
        });
      } else {
        const head = flat.map((option, index) => ({ option, index })).filter((entry) => entry.option.type !== 'font');
        if (head.length) groups.push({ label: null, items: head });
        for (const groupId of groupIds) {
          const items = flat
            .map((option, index) => ({ option, index }))
            .filter((entry) => entry.option.type === 'font' && entry.option.font.group === groupId);
          if (items.length) groups.push({ label: groupLabel(groupId, chinese), items });
        }
      }
      return { flat, groups };
    }

    // ------------------------------------------------------------------ panel

    /** Write one scope's font list through ui-theme (or its settings scope as a fallback). */
    function writeFontFamily(ctx, role, value) {
      try {
        if (ctx.theme && typeof ctx.theme.setFontFamily === 'function') {
          ctx.theme.setFontFamily(role, value);
          return;
        }
        const scope = ctx.configForms && ctx.configForms.get(THEME_NS);
        if (scope && typeof scope.set === 'function') scope.set(FONT_FIELDS[role], value);
      } catch (error) {
        // The durable value stays visible; the host reports its own failure.
      }
    }

    function createPanel(ctx, translate) {
      return function FontStudioPanel(props) {
        const isPage = Boolean(props && props.page);
        const t = translate;
        const [theme, setTheme] = React.useState(() => ctx.theme.getTheme());
        const [, setLocaleTick] = React.useState(0);
        const [query, setQuery] = React.useState('');
        const [openKey, setOpenKey] = React.useState(null);
        const [highlight, setHighlight] = React.useState(0);
        const [installedOnly, setInstalledOnly] = React.useState(false);
        const [hiddenNotice, setHiddenNotice] = React.useState({});
        const [availability, setAvailability] = React.useState(detectAll);
        const inputRef = React.useRef(null);
        const listRef = React.useRef(null);
        const panelRef = React.useRef(null);

        React.useEffect(() => {
          setTheme(ctx.theme.getTheme());
          const offTheme = ctx.on('theme/change', (snapshot) => setTheme(snapshot));
          const offLocale = ctx.locale.subscribe(() => setLocaleTick((value) => value + 1));
          return () => {
            if (typeof offTheme === 'function') offTheme();
            if (typeof offLocale === 'function') offLocale();
          };
        }, []);

        React.useEffect(() => {
          if (!openKey) return undefined;
          const role = openKey.split(':')[0];
          const onPointerDown = (event) => {
            const target = event.target;
            if (target instanceof Element && target.closest('[data-fs-scope="' + role + '"]')) return;
            setOpenKey(null);
          };
          document.addEventListener('pointerdown', onPointerDown, true);
          return () => document.removeEventListener('pointerdown', onPointerDown, true);
        }, [openKey]);

        React.useEffect(() => {
          if (!openKey) return;
          const node = panelRef.current;
          if (node && typeof node.scrollIntoView === 'function') node.scrollIntoView({ block: 'nearest' });
        }, [openKey]);

        React.useEffect(() => {
          if (!openKey) return;
          const list = listRef.current;
          if (!list) return;
          const node = document.getElementById('fsx-option-' + openKey.replace(':', '-') + '-' + highlight);
          if (!node || !node.offsetParent) return;
          const top = node.offsetTop;
          const bottom = top + node.offsetHeight;
          if (top < list.scrollTop) list.scrollTop = Math.max(0, top - 6);
          else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 6;
        }, [highlight, openKey]);

        const chinese = isChinese(ctx.locale.getSnapshot().active);
        const visibleFonts = React.useMemo(
          () => (installedOnly ? FONTS.filter((font) => availability[font.id]) : FONTS),
          [installedOnly, availability],
        );
        const filtered = React.useMemo(() => filterFonts(query, visibleFonts), [query, visibleFonts]);

        const partsOf = (role) => splitByScript(theme.fontFamilies ? theme.fontFamilies[role] : '');
        const isCurrent = (role, script, option) => {
          const value = partsOf(role)[script];
          if (option.type === 'default') return value === '';
          if (!value) return false;
          const font = option.font;
          if (font.name.toLowerCase() === value.toLowerCase()) return true;
          return (font.aliases || []).some((alias) => alias.toLowerCase() === value.toLowerCase());
        };

        const choose = (role, script, option) => {
          if (!option) return;
          setOpenKey(null);
          const parts = partsOf(role);
          parts[script] = option.type === 'default' ? '' : option.font.name;
          writeFontFamily(ctx, role, composeFamilies(parts));
        };

        const toggle = (role, script) => {
          const key = role + ':' + script;
          if (openKey === key) {
            setOpenKey(null);
            return;
          }
          const fonts = filterFonts(query, fontsByScript(visibleFonts, script));
          const options = buildOptions(fonts, query, chinese, SCRIPT_GROUPS[script]).flat;
          const index = options.findIndex((option) => isCurrent(role, script, option));
          setAvailability(detectAll());
          setHighlight(index >= 0 ? index : 0);
          setOpenKey(key);
        };

        const onKeyDown = (event, role, script) => {
          const key = role + ':' + script;
          const open = openKey === key;
          const fonts = filterFonts(query, fontsByScript(visibleFonts, script));
          const options = buildOptions(fonts, query, chinese, SCRIPT_GROUPS[script]).flat;
          if (!open) {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              toggle(role, script);
            }
            return;
          }
          if (event.key === 'ArrowDown') {
            event.preventDefault();
            setHighlight((value) => Math.min(options.length - 1, value + 1));
          } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            setHighlight((value) => Math.max(0, value - 1));
          } else if (event.key === 'Home') {
            event.preventDefault();
            setHighlight(0);
          } else if (event.key === 'End') {
            event.preventDefault();
            setHighlight(options.length - 1);
          } else if (event.key === 'Enter') {
            event.preventDefault();
            choose(role, script, options[highlight]);
          } else if (event.key === 'Escape') {
            event.preventDefault();
            setOpenKey(null);
          } else if (event.key === 'Tab') {
            setOpenKey(null);
          }
        };

        const renderOption = (role, script, option, index) => {
          const selected = isCurrent(role, script, option);
          const font = option.type === 'font' ? option.font : null;
          const label = option.type === 'default' ? t('systemDefault') : displayName(font, chinese);
          const style = font ? { fontFamily: cssStack(font) } : undefined;
          const missing = font ? availability[font.id] === false : false;
          const trailing = selected
            ? h('span', { className: 'fsx-opt-check' }, ICON_CHECK)
            : missing
              ? h('span', { className: 'fsx-opt-missing' }, t('notInstalled'))
              : h('span', { className: 'fsx-opt-check', style: { visibility: 'hidden' } }, ICON_CHECK);
          return h('button', {
            key: option.type === 'font' ? option.font.id : 'default',
            type: 'button',
            role: 'option',
            id: 'fsx-option-' + role + '-' + script + '-' + index,
            className: 'fsx-opt' + (missing ? ' is-missing' : ''),
            'aria-selected': selected ? 'true' : 'false',
            'data-hl': index === highlight ? 'true' : undefined,
            onClick: () => choose(role, script, option),
            onMouseEnter: () => setHighlight(index),
          },
            h('span', { className: 'fsx-opt-name', style }, label),
            h('span', { className: 'fsx-opt-sample', style }, font ? sampleFor(font) : t('systemDefaultHint')),
            trailing,
          );
        };

        const renderSelect = (role, script, value) => {
          const font = findFont(value);
          const label = value ? (font ? displayName(font, chinese) : value) : t('systemDefault');
          const key = role + ':' + script;
          const open = openKey === key;
          return h('div', { key: script, className: 'fsx-cell' },
            h('span', { className: 'fsx-cell-label' }, t('script.' + script)),
            h('button', {
              type: 'button',
              className: 'fsx-select',
              'aria-haspopup': 'listbox',
              'aria-expanded': open ? 'true' : 'false',
              'aria-controls': open ? 'fsx-list-' + role + '-' + script : undefined,
              'aria-label': t('role.' + role + '.title') + ' · ' + t('script.' + script) + ': ' + label,
              onClick: () => toggle(role, script),
              onKeyDown: (event) => onKeyDown(event, role, script),
            },
              h('span', {
                className: 'fsx-select-name' + (value ? '' : ' is-default'),
                style: font ? { fontFamily: cssStack(font) } : undefined,
              }, label),
              h('span', { className: 'fsx-chevron' }, ICON_CHEVRON),
            ),
          );
        };

        const renderScope = (role) => {
          const parts = partsOf(role.id);
          const hasAny = Boolean(parts.cjk || parts.latin || parts.extras.length);
          const openScript = openKey && openKey.indexOf(role.id + ':') === 0 ? openKey.split(':')[1] : null;
          const scriptFonts = openScript ? filterFonts(query, fontsByScript(visibleFonts, openScript)) : [];
          const installedInList = openScript
            ? scriptFonts.reduce((total, font) => total + (availability[font.id] ? 1 : 0), 0)
            : 0;
          const options = openScript
            ? buildOptions(scriptFonts, query, chinese, SCRIPT_GROUPS[openScript])
            : null;

          return h('div', {
            key: role.id,
            className: 'fsx-group',
            'data-fs-scope': role.id,
            'data-open': openScript ? 'true' : undefined,
          },
            h('div', { className: 'fsx-trow' },
              h('div', { className: 'fsx-scope-cell' },
                h('span', { className: 'fsx-scope-icon' }, SCOPE_ICONS[role.id]),
                h('div', { className: 'fsx-scope-text' },
                  h('div', { className: 'fsx-scope-name' }, t(role.title)),
                  h('div', { className: 'fsx-scope-desc' }, t(role.desc)),
                ),
              ),
              renderSelect(role.id, 'cjk', parts.cjk),
              renderSelect(role.id, 'latin', parts.latin),
              h('div', { className: 'fsx-action-cell' },
                h('button', {
                  type: 'button',
                  className: 'fsx-row-reset',
                  disabled: !hasAny,
                  title: t('reset'),
                  onClick: () => { writeFontFamily(ctx, role.id, ''); },
                },
                  h('span', { className: 'fsx-row-reset-icon' }, ICON_RESET),
                  h('span', null, t('resetShort')),
                ),
              ),
            ),
            openScript
              ? h('div', { ref: panelRef, className: 'fsx-tpanel' },
                h('div', { className: 'fsx-panel-head' },
                  h('span', null, t(openScript === 'cjk' ? 'cjkLibrary' : 'latinLibrary')),
                  h('span', null, query.trim()
                    ? t('menuMatches', { count: scriptFonts.length })
                    : t('panelCount', { count: scriptFonts.length, installed: installedInList })),
                ),
                scriptFonts.length === 0
                  ? h('div', { className: 'fsx-empty' },
                    h('div', { className: 'fsx-empty-title' }, t('noMatch')),
                    h('div', { className: 'fsx-empty-hint' }, t('noMatchHint')),
                  )
                  : h('div', {
                    id: 'fsx-list-' + role.id + '-' + openScript,
                    ref: listRef,
                    className: 'fsx-list',
                    role: 'listbox',
                    'aria-label': t(openScript === 'cjk' ? 'cjkLibrary' : 'latinLibrary'),
                    onPointerDown: (event) => event.stopPropagation(),
                  },
                    options.groups.map((group, groupIndex) => h('div', { key: 'group-' + groupIndex, className: 'fsx-optgroup' },
                      group.label ? h('div', { className: 'fsx-group-label' }, group.label) : null,
                      group.items.map((entry) => renderOption(role.id, openScript, entry.option, entry.index)),
                    )),
                  ),
              )
              : null,
          );
        };

        const anyCustom = ROLES.some((role) => {
          const parts = partsOf(role.id);
          return Boolean(parts.cjk || parts.latin || parts.extras.length);
        });

        const missingNames = [];
        for (const role of ROLES) {
          const parts = partsOf(role.id);
          for (const script of SCRIPTS) {
            const font = findFont(parts[script]);
            if (font && availability[font.id] === false) missingNames.push(displayName(font, chinese));
          }
        }
        const uniqueMissing = missingNames.filter((name, index) => missingNames.indexOf(name) === index);
        const missingKey = uniqueMissing.join('|');
        const showNotice = uniqueMissing.length > 0 && hiddenNotice.all !== missingKey;

        return h('div', { className: 'fsx-root' + (isPage ? ' is-page' : '') },
          h('style', { 'data-font-controller': '' }, CSS),
          isPage
            ? null
            : h('div', { className: 'fsx-head' },
              h('div', { className: 'fsx-head-text' },
                h('h2', { className: 'fsx-title' }, t('title')),
                h('p', { className: 'fsx-sub' }, t('subtitle')),
              ),
              h('button', {
                type: 'button',
                className: 'fsx-link',
                disabled: !anyCustom,
                onClick: () => { for (const role of ROLES) writeFontFamily(ctx, role.id, ''); },
              },
                h('span', { className: 'fsx-link-icon' }, ICON_RESET),
                h('span', null, t('resetAll')),
              ),
            ),
          h('div', { className: 'fsx-toolbar' },
            h('div', { className: 'fsx-search' },
              h('span', { className: 'fsx-search-icon' }, ICON_SEARCH),
              h('input', {
                ref: inputRef,
                className: 'fsx-input',
                type: 'search',
                value: query,
                placeholder: t('searchPlaceholder'),
                'aria-label': t('search'),
                spellCheck: false,
                onChange: (event) => { setQuery(event.target.value); },
                onKeyDown: (event) => {
                  if (event.key === 'Escape' && query) {
                    event.preventDefault();
                    setQuery('');
                  }
                },
              }),
              query
                ? h('button', {
                  type: 'button',
                  className: 'fsx-clear',
                  title: t('clear'),
                  'aria-label': t('clear'),
                  onClick: () => { setQuery(''); if (inputRef.current) inputRef.current.focus(); },
                }, ICON_CLOSE)
                : null,
            ),
            h('button', {
              type: 'button',
              className: 'fsx-toggle' + (installedOnly ? ' is-on' : ''),
              'aria-pressed': installedOnly ? 'true' : 'false',
              title: t('installedOnlyTitle'),
              onClick: () => setInstalledOnly((value) => !value),
            },
              h('span', { style: { display: 'inline-flex' } }, installedOnly ? ICON_CHECK : ICON_FILTER),
              h('span', null, t('installedOnly')),
            ),
            isPage
              ? h('button', {
                type: 'button',
                className: 'fsx-link',
                disabled: !anyCustom,
                onClick: () => { for (const role of ROLES) writeFontFamily(ctx, role.id, ''); },
              },
                h('span', { className: 'fsx-link-icon' }, ICON_RESET),
                h('span', null, t('resetAll')),
              )
              : null,
          ),
          h('div', { className: 'fsx-table' },
            h('div', { className: 'fsx-thead' },
              h('span', null, t('scopeColumn')),
              h('span', null, t('cjkColumn')),
              h('span', null, t('latinColumn')),
              h('span', null, t('actionColumn')),
            ),
            ROLES.map(renderScope),
          ),
          showNotice
            ? h('div', { className: 'fsx-notice' },
              h('span', { className: 'fsx-notice-icon' }, ICON_WARN),
              h('span', { className: 'fsx-notice-text' }, t('missingNotice', { name: uniqueMissing.join(chinese ? '、' : ', ') })),
              h('button', {
                type: 'button',
                className: 'fsx-notice-close',
                title: t('dismiss'),
                'aria-label': t('dismiss'),
                onClick: () => setHiddenNotice({ all: missingKey }),
              }, ICON_CLOSE),
            )
            : null,
        );
      };
    }

    // ------------------------------------------------------------------ reset & disable

    /**
     * One-click action next to the host's own switch: clear every scope, then ask
     * the Host plugin manager to disable this bundle. The Host switch itself
     * cannot be intercepted — this button performs both steps explicitly.
     */
    function createResetAndDisable(ctx, translate, target) {
      return function ResetAndDisable() {
        const [pending, setPending] = React.useState(false);
        const [busy, setBusy] = React.useState(false);
        const [error, setError] = React.useState(null);
        const t = translate;

        React.useEffect(() => {
          if (!pending) return undefined;
          const timer = setTimeout(() => setPending(false), 4000);
          return () => clearTimeout(timer);
        }, [pending]);

        const activate = async () => {
          if (busy) return;
          if (!pending) {
            setPending(true);
            return;
          }
          setPending(false);
          setBusy(true);
          setError(null);
          for (const role of ROLES) writeFontFamily(ctx, role.id, '');
          let remote = null;
          try {
            remote = ctx.get ? ctx.get('remote') : null;
          } catch (failure) {
            remote = null;
          }
          const manager = remote && remote.pluginManager;
          if (!manager || typeof manager.setBundleEnabled !== 'function') {
            setBusy(false);
            setError(t('resetAndDisableNoApi'));
            return;
          }
          try {
            const result = await manager.setBundleEnabled(target, false);
            if (result && result.ok === false) {
              const detail = result.error && (result.error.message || result.error.code);
              setBusy(false);
              setError(t('resetAndDisableFailed', { message: detail || 'unknown' }));
            }
          } catch (failure) {
            setBusy(false);
            setError(t('resetAndDisableFailed', { message: failure && failure.message ? failure.message : String(failure) }));
          }
        };

        return h('span', { className: 'fsxr' },
          h('style', { 'data-font-controller-action': '' }, ACTION_CSS),
          h('button', {
            type: 'button',
            className: 'fsxr-btn' + (pending ? ' is-confirm' : ''),
            disabled: busy,
            title: t('resetAndDisableTitle'),
            onClick: activate,
          },
            h('span', { className: 'fsxr-icon' }, ICON_POWER),
            h('span', null, busy ? t('resetAndDisableBusy') : pending ? t('resetAndDisableConfirm') : t('resetAndDisable')),
          ),
          error ? h('span', { className: 'fsxr-error' }, error) : null,
        );
      };
    }

    /** The same action as a `plugins.detail.actions` contribution for this bundle only. */
    function createDetailAction(ctx, translate) {
      const Button = createResetAndDisable(ctx, translate);
      return function FontStudioDetailAction(props) {
        const subject = props.subject;
        if (!subject || subject.kind !== 'bundle' || !subject.pkg || subject.pkg.name !== PACKAGE) return null;
        return h(Button);
      };
    }

    // ------------------------------------------------------------------ changelog

    function createChangelogBlock(ctx) {
      return function FontStudioChangelogBlock() {
        const [open, setOpen] = React.useState(false);
        const t = ctx.locale.bind(NS);
        return h('section', { className: 'fsx-cl', 'aria-label': t('changelog') },
          h('style', { 'data-font-controller-changelog': '' }, CHANGELOG_CSS),
          h('button', {
            type: 'button',
            className: 'fsx-cl-toggle',
            'aria-expanded': open ? 'true' : 'false',
            onClick: () => setOpen((value) => !value),
          },
            h('span', { className: 'fsx-cl-title' }, t('changelog')),
            h('span', { className: 'fsx-cl-count' }, t('changelogCount', { count: CHANGELOG.length })),
            h('span', { className: 'fsx-cl-chevron' }, ICON_CHEVRON),
          ),
          open
            ? h('div', { className: 'fsx-cl-list' },
              CHANGELOG.map((entry) => h('article', { key: entry.time, className: 'fsx-cl-entry' },
                h('div', { className: 'fsx-cl-entry-head' },
                  h('span', { className: 'fsx-cl-time' }, entry.time),
                  h('span', { className: 'fsx-cl-sep' }, '|'),
                  h('span', { className: 'fsx-cl-name' }, entry.title),
                ),
                h('ul', { className: 'fsx-cl-items' },
                  entry.items.map((item, index) => h('li', { key: index }, item)),
                ),
              )),
            )
            : null,
        );
      };
    }

    function createChangelog(ctx) {
      const Block = createChangelogBlock(ctx);
      return function FontStudioChangelog(props) {
        const subject = props.subject;
        if (!subject || subject.kind !== 'bundle' || !subject.pkg || subject.pkg.name !== PACKAGE) return null;
        return h(Block);
      };
    }

    // ------------------------------------------------------------------ page

    function createPage(Panel, Changelog, translate, ResetButton) {
      return function FontControllerPage() {
        return h('div', { className: 'fsp-page' },
          h('style', { 'data-font-controller-page': '' }, PAGE_CSS),
          h('div', { className: 'fsp-inner' },
            h('header', { className: 'fsp-head' },
              h('div', { className: 'fsp-head-text' },
                h('h1', { className: 'fsp-title' }, translate('appTitle')),
                h('p', { className: 'fsp-intro' }, translate('appDesc')),
              ),
              h('div', { className: 'fsp-actions' }, h(ResetButton)),
            ),
            h(Panel, { page: true }),
            h('div', { className: 'fsp-log' }, h(Changelog)),
          ),
        );
      };
    }

    // ------------------------------------------------------------------ plugin

    return {
      inject: ['slots', 'locale', 'theme', 'configForms'],
      apply(ctx) {
        const translate = ctx.locale.bind(NS);
        ctx.effect(
          () => ctx.locale.register(NS, { zh: ZH, en: EN }),
          'font studio: dictionaries',
        );
      },

      createPanel,
      createResetAndDisable,
    };

    }

/**
 * Shared composer picker kit: trigger chip, portaled menu, search field,
 * status dots and the two custom glyphs. Kept as a module body so the
 * front-ui builder can fold it into the single client bundle.
 *
 * The kit deliberately uses only `react`, `react-dom` and theme tokens: the
 * composer slot is shared with the official model seat, so the controls must
 * inherit the host palette and never depend on another plugin's CSS module.
 */
function createPickerKit(require) {
  const React = require('react')
  const { createPortal } = require('react-dom')
  const h = React.createElement

  const STYLE_ATTR = 'data-cfui-picker-style'
  let styleRefs = 0
  let styleNode = null

  const CSS = `
.cfui-pick{position:relative;display:inline-flex;min-width:0}
.cfui-pick-trigger{display:inline-flex;align-items:center;gap:5px;height:28px;max-width:190px;min-width:0;padding:0 6px;border:0;border-radius:var(--dsw-radius-sm,6px);background:transparent;color:var(--dsw-alias-label-secondary,#61666d);font:inherit;font-size:13px;line-height:20px;font-weight:400;cursor:pointer;outline:none}
.cfui-pick-trigger:disabled{color:var(--dsw-alias-label-dimmed,#b3b7bd);cursor:default}
@media (hover:hover){.cfui-pick-trigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}}
.cfui-pick-trigger:focus-visible{box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary,#2f6bff))}
.cfui-pick-icon{display:inline-flex;flex:none;width:20px;height:20px;align-items:center;justify-content:center;color:inherit;transition:color .15s ease}
.cfui-pick-glyph{display:block;flex:none;width:20px;height:20px;background:currentColor}
.cfui-pick-glyph[data-glyph=skill]{-webkit-mask:url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAABmJLR0QA/wD/AP+gvaeTAAABrklEQVQ4jc2Uv2sUQRiGn4kr3P0LlpZ3na1CZsAqkICFKCERjORsxL9gYd8BC5sgdioqEg0YCAYLU1jICIG0hmzgSCUWAUGwUNjChbHIHhxrdr1rxGmmeL/vmff7wcD/fszfArz3V2KMi8B54CeQAw8lHZ0WP9MGk7QUY9wEjoHHwFvgHJBLujuVw8rZJrAi6VXtoTngDTCQtD6xwxbnO8aYm8BTSUvj2pmmpBDC0Dl3BLyw1n4JIezX9Pw0vRFYJR1aaz8Dz6y1ByGEYZPunMtDCMOpSvbez0u6QUvvW9em6s9zYIWTSe8Av4DdJEkGZVnOjvTR4Bod1mCfOJnqvSRJegBlWR7WYY0Oa7APwB7wXtLqKE/SsjHmR5Zl260le++vxRjXgdVut7tdFMVH4CswL6lsa9EfJY/Der3eRlEUG8DZTqdzfRIYVGsjacY5dyfG+Ai4Jellv99/AlwEbJqm3yaBASTV/aD6ABYlbUlKgavAJUnHk8LGgZeNMfezLNuSNABSYE5SPg0MqpKdc99jjGvW2lngNrAs6d20MBibsqQF4ALwWtKwOeUfn98zFcFIXTr9YgAAAABJRU5ErkJggg==") center/20px 20px no-repeat;mask:url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAABmJLR0QA/wD/AP+gvaeTAAABrklEQVQ4jc2Uv2sUQRiGn4kr3P0LlpZ3na1CZsAqkICFKCERjORsxL9gYd8BC5sgdioqEg0YCAYLU1jICIG0hmzgSCUWAUGwUNjChbHIHhxrdr1rxGmmeL/vmff7wcD/fszfArz3V2KMi8B54CeQAw8lHZ0WP9MGk7QUY9wEjoHHwFvgHJBLujuVw8rZJrAi6VXtoTngDTCQtD6xwxbnO8aYm8BTSUvj2pmmpBDC0Dl3BLyw1n4JIezX9Pw0vRFYJR1aaz8Dz6y1ByGEYZPunMtDCMOpSvbez0u6QUvvW9em6s9zYIWTSe8Av4DdJEkGZVnOjvTR4Bod1mCfOJnqvSRJegBlWR7WYY0Oa7APwB7wXtLqKE/SsjHmR5Zl260le++vxRjXgdVut7tdFMVH4CswL6lsa9EfJY/Der3eRlEUG8DZTqdzfRIYVGsjacY5dyfG+Ai4Jellv99/AlwEbJqm3yaBASTV/aD6ABYlbUlKgavAJUnHk8LGgZeNMfezLNuSNABSYE5SPg0MqpKdc99jjGvW2lngNrAs6d20MBibsqQF4ALwWtKwOeUfn98zFcFIXTr9YgAAAABJRU5ErkJggg==") center/20px 20px no-repeat}
.cfui-pick-glyph[data-glyph=mcp]{-webkit-mask:url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAABmJLR0QA/wD/AP+gvaeTAAAB0klEQVQ4jbXUP2gUQRTH8e/bXUFIwCNgscbCwj9NwEJBRAQrTWNhYWmhEk9QEEQLya3704UNctobCFjZBcFKDFhoYRHU6iCFlUVEUFDQExzZG4ts5HJe7m4VXzdvZj78GB5jVCxJNTM74L0fC8NwJUmSt937VgEaB+4A54EfwDdgB7AMXJL0CiAYNRXwDDgKTEuqSZqMomgn8Bp4IenYSAlLbKlcHpf0pc+Z28A5YO/AhKNgAHEcZ4CZ2alNE26GSdpqZqe999uAR5Lel/2HwMe+CQdgNeC5934OmAFaWZbtK885IPoDHIItsfbuU5L2Ay+Lorhc9g4DraAitqEPfAe2SDrD2ggtBn+LSboGnDSzd8C8mV2R9CkAaDabY8DTilgG3Pfe3wSSNE0fAEQA7Xb7FjAOHOkZjeuAB070weaBi0Ai6e76hah80LPATO+cxXEsQPV6/WcfrG5mjTRN73XfifI8n3DOTQBv6Kl1aFQMIHDOfQVcEASTvZtVMYBAkgOedDqdq/+KQfk5ZFm2pyiKZeBxFEWzjUZjNc/z7c65WaAOzAE3hmG/wTLJFLAAHAI+AzWgBVwAPgAHJS0OwjaAXfBuYFcYhqtJkqwMA/57/QKh/+cYd2zg4wAAAABJRU5ErkJggg==") center/20px 20px no-repeat;mask:url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAABmJLR0QA/wD/AP+gvaeTAAAB0klEQVQ4jbXUP2gUQRTH8e/bXUFIwCNgscbCwj9NwEJBRAQrTWNhYWmhEk9QEEQLya3704UNctobCFjZBcFKDFhoYRHU6iCFlUVEUFDQExzZG4ts5HJe7m4VXzdvZj78GB5jVCxJNTM74L0fC8NwJUmSt937VgEaB+4A54EfwDdgB7AMXJL0CiAYNRXwDDgKTEuqSZqMomgn8Bp4IenYSAlLbKlcHpf0pc+Z28A5YO/AhKNgAHEcZ4CZ2alNE26GSdpqZqe999uAR5Lel/2HwMe+CQdgNeC5934OmAFaWZbtK885IPoDHIItsfbuU5L2Ay+Lorhc9g4DraAitqEPfAe2SDrD2ggtBn+LSboGnDSzd8C8mV2R9CkAaDabY8DTilgG3Pfe3wSSNE0fAEQA7Xb7FjAOHOkZjeuAB070weaBi0Ai6e76hah80LPATO+cxXEsQPV6/WcfrG5mjTRN73XfifI8n3DOTQBv6Kl1aFQMIHDOfQVcEASTvZtVMYBAkgOedDqdq/+KQfk5ZFm2pyiKZeBxFEWzjUZjNc/z7c65WaAOzAE3hmG/wTLJFLAAHAI+AzWgBVwAPgAHJS0OwjaAXfBuYFcYhqtJkqwMA/57/QKh/+cYd2zg4wAAAABJRU5ErkJggg==") center/20px 20px no-repeat}
.cfui-pick-trigger[data-active=true] .cfui-pick-icon{color:var(--dsw-alias-state-business-primary,#2f6bff)}
.cfui-pick-trigger[data-active=true] .cfui-pick-label{color:var(--dsw-alias-label-secondary,#61666d)}
.cfui-pick-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cfui-pick-dot{flex:none;width:5px;height:5px;border-radius:50%;background:var(--dsw-alias-state-business-primary,#2f6bff);opacity:.8}
.cfui-pick-trigger[data-tone=warn] .cfui-pick-dot{background:var(--dsw-alias-state-warn-primary,#b87700)}
.cfui-pick-trigger[data-tone=error] .cfui-pick-dot{background:var(--dsw-alias-state-error-primary,#d93026)}
.cfui-pick-trigger[data-tone=muted] .cfui-pick-dot{background:var(--dsw-alias-label-caption,#8a919c);opacity:.55}
.cfui-pick-menu{position:fixed;z-index:1100;box-sizing:border-box;display:flex;flex-direction:column;width:min(320px,calc(100vw - 24px));max-height:min(380px,calc(100vh - 88px));padding:4px;border:0;border-radius:var(--dsw-radius-xl,12px);background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:var(--dsw-elevation-prominent,0 10px 30px rgba(0,0,0,.18));color:var(--dsw-alias-label-primary,#1f2329);overflow:hidden;outline:none}
.cfui-pick-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px 4px;color:var(--dsw-alias-label-tertiary,#8a919c);font-size:11px;line-height:16px;font-weight:500;letter-spacing:.02em;text-transform:none;flex:none}
.cfui-pick-head-title{display:inline-flex;align-items:center;gap:5px;min-width:0}
.cfui-pick-help{display:inline-flex;align-items:center;justify-content:center;flex:none;width:14px;height:14px;color:inherit;opacity:.55;cursor:help;outline:none;border-radius:50%}
.cfui-pick-help:hover,.cfui-pick-help:focus-visible{opacity:1}
.cfui-pick-help:focus-visible{box-shadow:0 0 0 2px var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary,#2f6bff))}
.cfui-pick-head b{color:var(--dsw-alias-label-secondary,#61666d);font-weight:500}
.cfui-pick-head-btn{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,#8a919c);cursor:pointer}
.cfui-pick-head-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04));color:var(--dsw-alias-label-secondary,#61666d)}
.cfui-pick-search{position:relative;display:flex;align-items:center;flex:none;margin:2px 2px 4px}
.cfui-pick-search input{box-sizing:border-box;width:100%;height:30px;padding:0 26px 0 8px;border:0;border-radius:var(--dsw-radius-md,8px);outline:none;background:var(--dsw-alias-bg-layer-2,#f5f6f8);color:var(--dsw-alias-label-primary,#1f2329);font:inherit;font-size:12px;line-height:18px}
.cfui-pick-search input::placeholder{color:var(--dsw-alias-label-caption,#8a919c)}
.cfui-pick-search-icon{position:absolute;right:7px;display:inline-flex;width:12px;height:12px;color:var(--dsw-alias-label-caption,#8a919c);pointer-events:none}
.cfui-pick-list{display:flex;flex-direction:column;min-height:0;overflow-x:hidden;overflow-y:auto;padding:0 0 2px}
.cfui-pick-list::-webkit-scrollbar{width:6px}
.cfui-pick-list::-webkit-scrollbar-thumb{background:var(--dsw-alias-scrollbar-bg-l2,rgba(0,0,0,.16));border-radius:3px}
.cfui-pick-row{display:flex;align-items:center;gap:8px;width:100%;min-height:34px;padding:5px 8px;border:0;border-radius:var(--dsw-radius-md,8px);background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer;outline:none}
.cfui-pick-row:hover:not(:disabled),.cfui-pick-row:focus-visible{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}
.cfui-pick-row:disabled{color:var(--dsw-alias-label-dimmed,#b3b7bd);cursor:default}
.cfui-pick-row[data-selected=true]{background:transparent}
.cfui-pick-row-main{display:flex;flex:1;flex-direction:column;min-width:0;gap:1px}
.cfui-pick-name{overflow:hidden;color:inherit;font-size:13px;line-height:18px;font-weight:400;text-overflow:ellipsis;white-space:nowrap}
.cfui-pick-desc{overflow:hidden;color:var(--dsw-alias-label-tertiary,#8a919c);font-size:11px;line-height:16px;text-overflow:ellipsis;white-space:nowrap}
.cfui-pick-row[data-selected=true] .cfui-pick-name{font-weight:500}
.cfui-pick-mark{display:grid;place-items:center;flex:0 0 14px;width:14px;height:14px;color:var(--dsw-alias-label-primary,#1f2329)}
.cfui-pick-status{flex:0 0 6px;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-label-tertiary,#8a919c)}
.cfui-pick-status[data-state=connected]{background:var(--dsw-alias-state-success-primary,#2aa866)}
.cfui-pick-status[data-state=connecting],.cfui-pick-status[data-state=reconnecting],.cfui-pick-status[data-state=waiting]{background:var(--dsw-alias-state-warn-primary,#b87700)}
.cfui-pick-status[data-state=failed]{background:var(--dsw-alias-state-error-primary,#d93026)}
.cfui-pick-status[data-state=disabled],.cfui-pick-status[data-state=closed],.cfui-pick-status[data-state=unknown]{background:var(--dsw-alias-label-caption,#8a919c);opacity:.55}
.cfui-pick-status[data-state=static]{background:transparent;box-shadow:inset 0 0 0 1.5px var(--dsw-alias-label-tertiary,#8a919c)}
.cfui-pick-action{flex:none;padding:2px 4px;border:0;border-radius:5px;background:transparent;color:var(--dsw-alias-label-link,var(--dsw-alias-state-business-primary,#2f6bff));font:inherit;font-size:11px;line-height:16px;cursor:pointer}
.cfui-pick-action:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}
.cfui-pick-statusline{display:flex;align-items:center;gap:6px;padding:10px;color:var(--dsw-alias-label-tertiary,#8a919c);font-size:12px;line-height:18px}
.cfui-pick-empty{display:flex;flex-direction:column;gap:3px;padding:12px 10px;color:var(--dsw-alias-label-tertiary,#8a919c);font-size:12px;line-height:18px}
.cfui-pick-empty b{color:var(--dsw-alias-label-secondary,#61666d);font-weight:500}
.cfui-pick-error{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin:2px;padding:7px 8px;border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-interactive-bg-hover-danger,rgba(217,48,38,.08));color:var(--dsw-alias-state-error-primary,#d93026);font-size:11px;line-height:16px}
.cfui-pick-error button{flex:none;padding:0;border:0;background:transparent;color:inherit;font:inherit;font-weight:600;cursor:pointer}
.cfui-pick-sep{flex:none;height:1px;margin:3px 6px;background:var(--dsw-alias-border-l1,rgba(0,0,0,.08))}
.cfui-pick-clear{display:flex;align-items:center;gap:6px;width:100%;min-height:30px;padding:4px 8px;border:0;border-radius:var(--dsw-radius-md,8px);background:transparent;color:var(--dsw-alias-label-tertiary,#8a919c);font:inherit;font-size:12px;line-height:18px;text-align:left;cursor:pointer}
.cfui-pick-clear:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04));color:var(--dsw-alias-label-secondary,#61666d)}
.cfui-pick-clear svg{width:12px;height:12px}
@keyframes cfui-pick-pulse{0%,100%{opacity:.45}50%{opacity:1}}
.cfui-pick-status[data-state=connecting],.cfui-pick-status[data-state=reconnecting]{animation:cfui-pick-pulse 1.2s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.cfui-pick-status{animation:none!important}}
@media (max-width:1040px){.cfui-pick-trigger{max-width:132px}.cfui-pick-label{max-width:64px}}
@media (max-width:820px){.cfui-pick-trigger{max-width:34px;padding:0 5px}.cfui-pick-label{display:none}}
`

  function usePickerStyle() {
    React.useEffect(() => {
      if (typeof document === 'undefined') return undefined
      if (styleNode === null || !styleNode.isConnected) {
        styleNode = document.querySelector('style[' + STYLE_ATTR + ']')
      }
      if (styleNode === null) {
        styleNode = document.createElement('style')
        styleNode.setAttribute(STYLE_ATTR, '')
        styleNode.textContent = CSS
        document.head.appendChild(styleNode)
      }
      styleRefs += 1
      return () => {
        styleRefs -= 1
        if (styleRefs > 0) return
        styleRefs = 0
        if (styleNode !== null && styleNode.parentNode !== null) styleNode.parentNode.removeChild(styleNode)
        styleNode = null
      }
    }, [])
  }

  const ICON_SKILL = h('span', {
    className: 'cfui-pick-glyph',
    'data-glyph': 'skill',
    'aria-hidden': 'true',
  })

  const ICON_MCP = h('span', {
    className: 'cfui-pick-glyph',
    'data-glyph': 'mcp',
    'aria-hidden': 'true',
  })

  const ICON_CHECK = h('svg', {
    viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
  }, h('path', { d: 'm3.2 8.4 3.1 3.1 6.5-6.7' }))

  const ICON_SEARCH = h('svg', {
    viewBox: '0 0 16 16', width: 12, height: 12, fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.5, strokeLinecap: 'round', 'aria-hidden': 'true',
  }, h('circle', { cx: 7, cy: 7, r: 4.2 }), h('path', { d: 'm10.2 10.2 3 3' }))

  const ICON_X = h('svg', {
    viewBox: '0 0 16 16', width: 12, height: 12, fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.5, strokeLinecap: 'round', 'aria-hidden': 'true',
  }, h('path', { d: 'm4 4 8 8M12 4l-8 8' }))

  const ICON_HELP = h('svg', {
    viewBox: '0 0 16 16', width: 14, height: 14, fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.15, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
  },
    h('circle', { cx: 8, cy: 8, r: 6.85 }),
    h('path', { d: 'M6 6.2c0-1.2 1-2.1 2.1-2.1s2 .9 2 2c0 .9-.6 1.4-1.3 1.8-.4.2-.7.6-.7 1v.2' }),
    h('circle', { cx: 8, cy: 11.8, r: 0.75, fill: 'currentColor', stroke: 'none' }),
  )

  /** Shared glass hint: enter to show, leave to hide; portal keeps it out of clipping boxes. */
  function useGlassHint(text) {
    const ref = React.useRef(null)
    const tipRef = React.useRef(null)
    const [open, setOpen] = React.useState(false)
    const [position, setPosition] = React.useState(null)

    const show = () => {
      if (!text) return
      const node = ref.current
      if (node === null) return
      const rect = node.getBoundingClientRect()
      const width = 240
      const left = Math.max(12, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 12))
      const below = rect.bottom + 8
      const top = below + 64 > window.innerHeight ? Math.max(12, rect.top - 62) : below
      setPosition({ left, top })
      setOpen(true)
    }
    const hide = () => setOpen(false)

    React.useEffect(() => {
      if (!open) return undefined
      const close = () => setOpen(false)
      window.addEventListener('scroll', close, true)
      window.addEventListener('resize', close)
      return () => {
        window.removeEventListener('scroll', close, true)
        window.removeEventListener('resize', close)
      }
    }, [open])

    // The tip's width is content-driven; measure it after the portal renders and
    // correct the assumed 240px box so short hints stay centred on their anchor.
    React.useLayoutEffect(() => {
      if (!open || position === null) return undefined
      const tip = tipRef.current
      const anchor = ref.current
      if (tip === null || anchor === null) return undefined
      const rect = anchor.getBoundingClientRect()
      const measured = tip.getBoundingClientRect().width
      const width = measured > 0 ? measured : 240
      const left = Math.max(12, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 12))
      const below = rect.bottom + 8
      const top = below + 64 > window.innerHeight ? Math.max(12, rect.top - 62) : below
      if (Math.abs(position.left - left) > 0.5 || Math.abs(position.top - top) > 0.5) {
        setPosition({ left, top })
      }
      return undefined
    }, [open, position, text])

    return {
      ref,
      show,
      hide,
      layer: open && position !== null ? createPortal(h('div', {
        ref: tipRef,
        className: 'cfui-hint-tip',
        role: 'tooltip',
        style: position,
      }, text), document.body) : null,
    }
  }

  /** Circled question mark with the shared glass hint. */
  function HelpMark(props) {
    const hint = useGlassHint(props.text)
    return h(React.Fragment, null,
      h('span', {
        ref: hint.ref,
        className: 'cfui-pick-help',
        tabIndex: 0,
        role: 'img',
        'aria-label': props.text,
        onMouseEnter: hint.show,
        onMouseLeave: hint.hide,
        onFocus: hint.show,
        onBlur: hint.hide,
      }, ICON_HELP),
      hint.layer,
    )
  }

  function Trigger(props) {
    const { icon, label, active, tone, open, disabled, title, ariaLabel, onClick } = props
    const hint = useGlassHint(title)
    return h(React.Fragment, null,
      h('button', {
        ref: hint.ref,
        type: 'button',
        className: 'cfui-pick-trigger',
        'data-active': active ? 'true' : 'false',
        'data-tone': tone ?? undefined,
        'aria-haspopup': 'menu',
        'aria-expanded': open ? 'true' : 'false',
        'aria-label': ariaLabel,
        disabled,
        onClick: (event) => {
          hint.hide()
          if (onClick) onClick(event)
        },
        onMouseEnter: hint.show,
        onMouseLeave: hint.hide,
        onMouseDown: (event) => { event.preventDefault() },
      },
        h('span', { className: 'cfui-pick-icon', 'aria-hidden': 'true' }, icon),
        active && label ? h('span', { className: 'cfui-pick-label' }, label) : null,
        active ? h('span', { className: 'cfui-pick-dot', 'aria-hidden': 'true' }) : null,
      ),
      hint.layer,
    )
  }

  function Menu(props) {
    const { open, anchorRef, onClose, title, aside, help, children, initialFocus, ariaLabel } = props
    const menuRef = React.useRef(null)
    const [position, setPosition] = React.useState(null)

    React.useLayoutEffect(() => {
      if (!open) return undefined
      const measure = () => {
        const anchor = anchorRef.current
        if (anchor === null) return
        const rect = anchor.getBoundingClientRect()
        const width = Math.min(320, window.innerWidth - 24)
        const right = Math.max(12, Math.min(window.innerWidth - rect.right, window.innerWidth - width - 12))
        const bottom = Math.max(12, window.innerHeight - rect.top + 8)
        setPosition({ right, bottom, maxHeight: Math.max(160, Math.min(380, rect.top - 20)) })
      }
      measure()
      window.addEventListener('resize', measure)
      window.addEventListener('scroll', measure, true)
      return () => {
        window.removeEventListener('resize', measure)
        window.removeEventListener('scroll', measure, true)
      }
    }, [open, anchorRef])

    React.useEffect(() => {
      if (!open) return undefined
      const onPointer = (event) => {
        const target = event.target
        if (menuRef.current?.contains(target)) return
        if (anchorRef.current?.contains(target)) return
        onClose(false)
      }
      document.addEventListener('mousedown', onPointer, true)
      return () => document.removeEventListener('mousedown', onPointer, true)
    }, [open, onClose, anchorRef])

    React.useEffect(() => {
      if (!open || initialFocus === false) return
      const frame = window.requestAnimationFrame(() => {
        const node = menuRef.current
        if (node === null) return
        const first = node.querySelector('input, button:not([disabled])')
        first?.focus({ preventScroll: true })
      })
      return () => window.cancelAnimationFrame(frame)
    }, [open, initialFocus])

    if (!open || position === null) return null

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose(true)
        return
      }
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
      const node = menuRef.current
      if (node === null) return
      const items = [...node.querySelectorAll('input, button:not([disabled])')]
      if (items.length === 0) return
      event.preventDefault()
      const active = items.indexOf(document.activeElement)
      const direction = event.key === 'ArrowDown' ? 1 : -1
      const next = active === -1 ? (direction > 0 ? 0 : items.length - 1) : (active + direction + items.length) % items.length
      items[next].focus()
    }

    return createPortal(h('div', {
      ref: menuRef,
      className: 'cfui-pick-menu',
      role: 'menu',
      'aria-label': ariaLabel ?? title,
      style: position,
      onKeyDown,
    },
      title ? h('div', { className: 'cfui-pick-head' },
        h('span', { className: 'cfui-pick-head-title' },
          title,
          help ? h(HelpMark, { text: help }) : null,
        ),
        aside ?? null,
      ) : null,
      children,
    ), document.body)
  }

  function ClearRow(props) {
    return h('button', { type: 'button', className: 'cfui-pick-clear', onClick: props.onClick },
      h('span', { 'aria-hidden': 'true' }, ICON_X),
      h('span', null, props.label),
    )
  }

  function ErrorStrip(props) {
    return h('div', { className: 'cfui-pick-error' },
      h('span', null, props.message),
      props.onRetry ? h('button', { type: 'button', onClick: props.onRetry }, props.retryLabel) : null,
    )
  }

  function StatusLine(props) {
    return h('div', { className: 'cfui-pick-statusline', role: 'status' }, props.children)
  }

  function readString(key) {
    try {
      return window.localStorage.getItem(key)
    } catch {
      return null
    }
  }

  function writeString(key, value) {
    try {
      if (value === null || value === undefined || value === '') window.localStorage.removeItem(key)
      else window.localStorage.setItem(key, String(value))
    } catch {
      // Private browsing can refuse storage; the in-memory state still works.
    }
  }

  /** Case-insensitive ordered subsequence match, prefix hits first. */
  function rankByName(items, query) {
    const needle = query.trim().toLowerCase()
    if (needle === '') return items.slice()
    const ranked = []
    for (const [index, item] of items.entries()) {
      const name = String(item.name ?? '').toLowerCase()
      if (name === needle) { ranked.push({ index, score: 0, item }); continue }
      if (name.startsWith(needle)) { ranked.push({ index, score: 1, item }); continue }
      let at = 0
      let matched = true
      for (const char of needle) {
        at = name.indexOf(char, at)
        if (at < 0) { matched = false; break }
        at += 1
      }
      if (matched) ranked.push({ index, score: 2 + (at - needle.length) / Math.max(1, name.length), item })
    }
    ranked.sort((left, right) => left.score - right.score || left.index - right.index)
    return ranked.map(entry => entry.item)
  }

  return {
    React,
    h,
    createPortal,
    usePickerStyle,
    Trigger,
    Menu,
    ClearRow,
    ErrorStrip,
    StatusLine,
    ICONS: { skill: ICON_SKILL, mcp: ICON_MCP, check: ICON_CHECK, search: ICON_SEARCH, close: ICON_X },
    readString,
    writeString,
    rankByName,
  }
}

/**
 * Skill picker for the composer tool row.
 *
 * Selecting a skill writes the official `/name ` invocation into the draft:
 * the Host's pre-step boundary injects that skill's instructions when the
 * message is sent, so the conversation genuinely uses the picked skill. The
 * trigger only lights up while the token is still in the draft.
 */
function createSkillPicker(require, kit) {
  const { React, h, usePickerStyle, Trigger, Menu, ClearRow, ErrorStrip, StatusLine, ICONS, readString, writeString, rankByName } = kit

  const TOKEN = /(^|\s)\/([a-z0-9]+(?:-[a-z0-9]+)*)(?=\s|$)/

  function skillToken(draft) {
    const match = TOKEN.exec(draft)
    return match === null ? null : match[2]
  }

  function hasToken(draft, name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\    // __MODULE_FUNCTIONS__')
    return new RegExp('(^|\\s)/' + escaped + '(?=\\s|$)').test(draft)
  }

  function withSkill(draft, name, known) {
    if (hasToken(draft, name)) return draft
    const current = skillToken(draft)
    if (current !== null && known.has(current)) {
      const at = draft.indexOf('/' + current)
      if (at >= 0) {
        return draft.slice(0, at) + '/' + name + ' ' + draft.slice(at + current.length + 1).replace(/^\s+/, '')
      }
    }
    if (draft.trim() === '') return '/' + name + ' '
    return '/' + name + ' ' + draft.replace(/^\s+/, '')
  }

  function withoutSkill(draft, name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\    // __MODULE_FUNCTIONS__')
    const match = new RegExp('(^|\\s)(/' + escaped + ')(?=\\s|$)').exec(draft)
    if (match === null) return draft
    const at = match.index + match[1].length
    const before = draft.slice(0, at).replace(/\s+$/, '')
    const after = draft.slice(at + match[2].length).replace(/^\s+/, '')
    if (before === '') return after
    if (after === '') return before
    return before + ' ' + after
  }

  function SkillPicker(props) {
    const { sessionId, useInput, inputActions, t, loadSkills, readSelection, writeSelection } = props
    usePickerStyle()
    const input = useInput(state => state)
    const [open, setOpen] = React.useState(false)
    const [skills, setSkills] = React.useState([])
    const [status, setStatus] = React.useState('idle')
    const [error, setError] = React.useState(null)
    const [query, setQuery] = React.useState('')
    const [selected, setSelected] = React.useState(() => readSelection(sessionId))
    const anchorRef = React.useRef(null)
    const requestRef = React.useRef(0)

    const draft = input?.draft ?? ''
    const token = skillToken(draft)
    const known = React.useMemo(() => new Set(skills.map(skill => skill.name)), [skills])
    const activeName = token !== null && (known.has(token) || token === selected) ? token : null
    const busy = input === undefined || input.phase !== 'plain'
    const triggerDisabled = busy || typeof inputActions?.setDraft !== 'function'

    React.useEffect(() => {
      setSkills([])
      setStatus('idle')
      setError(null)
      setQuery('')
      setSelected(readSelection(sessionId))
    }, [sessionId])

    const load = React.useCallback(() => {
      if (typeof loadSkills !== 'function') {
        setStatus('error')
        setError(t('composer.skill.unavailable'))
        return
      }
      const request = requestRef.current + 1
      requestRef.current = request
      setStatus('loading')
      setError(null)
      Promise.resolve()
        .then(() => loadSkills())
        .then((result) => {
          if (request !== requestRef.current) return
          if (result !== null && typeof result === 'object' && result.ok === false) {
            throw new Error(result.error?.message ?? 'skills/list failed')
          }
          const list = result?.value?.skills
          setSkills(Array.isArray(list) ? list : [])
          setStatus('ready')
        })
        .catch((failure) => {
          if (request !== requestRef.current) return
          setStatus('error')
          setError(failure?.message ?? String(failure))
        })
    }, [loadSkills, t])

    const show = () => {
      if (triggerDisabled) return
      if (status === 'idle' || status === 'error') load()
      setQuery('')
      setOpen(true)
    }

    const close = (restoreFocus) => {
      setOpen(false)
      if (restoreFocus) window.requestAnimationFrame(() => anchorRef.current?.querySelector('button')?.focus({ preventScroll: true }))
    }

    const choose = (skill) => {
      if (typeof inputActions?.setDraft !== 'function') return
      const next = withSkill(draft, skill.name, known)
      if (next !== draft) inputActions.setDraft(next)
      setSelected(skill.name)
      writeSelection(sessionId, skill.name)
      close(false)
    }

    const clear = () => {
      if (typeof inputActions?.setDraft !== 'function') return
      const name = activeName ?? selected
      if (name !== null && name !== undefined) {
        const next = withoutSkill(draft, name)
        if (next !== draft) inputActions.setDraft(next)
      }
      setSelected(null)
      writeSelection(sessionId, null)
      close(false)
    }

    const title = t('composer.skill.title')
    const active = activeName !== null
    const ariaLabel = active
      ? t('composer.skill.aria', { name: activeName })
      : t('composer.skill.select')
    const filtered = query.trim() === '' ? skills : rankByName(skills, query)
    const showSearch = skills.length > 6

    return h('div', { className: 'cfui-pick', ref: anchorRef },
      h(Trigger, {
        icon: ICONS.skill,
        label: active ? activeName : null,
        active,
        open,
        disabled: triggerDisabled,
        title: active ? t('composer.skill.active', { name: activeName }) : t('composer.skill.select'),
        ariaLabel,
        onClick: () => { open ? close(true) : show() },
      }),
      h(Menu, {
        open,
        anchorRef,
        onClose: close,
        title,
        aside: status === 'ready' ? h('b', null, String(skills.length)) : null,
        ariaLabel: title,
        initialFocus: showSearch,
      },
        showSearch ? h('div', { className: 'cfui-pick-search' },
          h('input', {
            type: 'text',
            role: 'searchbox',
            value: query,
            placeholder: t('composer.skill.search'),
            'aria-label': t('composer.skill.search'),
            onChange: event => setQuery(event.target.value),
          }),
          h('span', { className: 'cfui-pick-search-icon', 'aria-hidden': 'true' }, ICONS.search),
        ) : null,
        status === 'loading' ? h(StatusLine, null, t('composer.skill.loading')) : null,
        status === 'error' ? h(ErrorStrip, {
          message: t('composer.skill.error') + (error ? '：' + error : ''),
          retryLabel: t('composer.skill.retry'),
          onRetry: load,
        }) : null,
        status === 'ready' && filtered.length === 0
          ? h('div', { className: 'cfui-pick-empty' }, h('b', null, t('composer.skill.empty')), h('span', null, t('composer.skill.emptyHint')))
          : null,
        status === 'ready' && filtered.length > 0
          ? h('div', { className: 'cfui-pick-list', role: 'group' },
            filtered.map(skill => h('button', {
              key: skill.name,
              type: 'button',
              role: 'menuitemradio',
              'aria-checked': activeName === skill.name ? 'true' : 'false',
              className: 'cfui-pick-row',
              'data-selected': activeName === skill.name ? 'true' : 'false',
              title: '/' + skill.name,
              onClick: () => choose(skill),
            },
              h('span', { className: 'cfui-pick-row-main' },
                h('span', { className: 'cfui-pick-name' }, '/' + skill.name),
                h('span', { className: 'cfui-pick-desc' }, skill.description || (skill.modelInvocable ? '' : t('composer.skill.userOnly'))),
              ),
              skill.modelInvocable ? null : h('span', { className: 'cfui-pick-desc' }, t('composer.skill.userOnly')),
              h('span', { className: 'cfui-pick-mark', 'aria-hidden': 'true' }, activeName === skill.name ? ICONS.check : null),
            )),
          ) : null,
        active || selected !== null ? h(React.Fragment, null,
          h('div', { className: 'cfui-pick-sep', 'aria-hidden': 'true' }),
          h(ClearRow, { label: t('composer.skill.clear'), onClick: clear }),
        ) : null,
      ),
    )
  }

  /**
   * Register the picker into the composer's compact control row.
   * @param ctx - client root context.
   * @param hooks - optional `{ track(slot, callback, dispose) }` used by the
   *   shell to remove the registration when the feature switch is off.
   */
  function applySkillPicker(ctx, hooks, resolveSkills) {
    const mount = (slot, callback) => {
      const dispose = ctx.slots.inject(slot, callback)
      if (hooks && typeof hooks.track === 'function') hooks.track(slot, callback, dispose)
      return dispose
    }
    mount('conversation.input.right', () => ctx.slots.register({
      name: 'conversation.input.right',
      id: 'cfui-skill',
      order: 20,
      locale: 'clientFrontUi',
      inject: (sessionId) => ({
        sessionId,
        loadSkills: () => {
          const remote = typeof resolveSkills === 'function' ? resolveSkills() : undefined
          if (!remote || typeof remote.list !== 'function') throw new Error('skills remote is unavailable')
          return remote.list({ sessionId })
        },
        readSelection: id => readString('cfui.skill.v1.' + id),
        writeSelection: (id, name) => writeString('cfui.skill.v1.' + id, name),
      }),
    }, SkillPicker))
  }

  return { applySkillPicker, SkillPicker }
}

/**
 * MCP server picker for the composer tool row.
 *
 * MCP servers are a Host-scoped fleet: every connected server already exposes
 * its tools to the conversation. This picker surfaces that fleet in the
 * composer, keeps one server marked as the session's focus, and lets a failed
 * server be reconnected in place. Selection is presentation state, not a tool
 * permission change.
 */
function createMcpPicker(require, kit) {
  const { React, h, usePickerStyle, Trigger, Menu, ClearRow, ErrorStrip, StatusLine, ICONS, readString, writeString } = kit

  /** Plugin-owned observable over the Host's MCP watch stream. */
  function createMcpStore(ctx, resolveManager, resolveInventory) {
    let snapshot = { status: 'idle', servers: [], error: null }
    const listeners = new Set()
    let controller = null
    let running = false
    let managerServers = []
    let managerStatus = 'idle'
    let managerError = null
    let staticServers = []
    let staticStatus = 'idle'
    let staticError = null
    let loadingStatic = false

    const manager = () => (typeof resolveManager === 'function' ? resolveManager() : undefined)
    const inventory = () => (typeof resolveInventory === 'function' ? resolveInventory() : undefined)

    const emit = () => {
      for (const listener of [...listeners]) {
        try { listener() } catch { /* one bad consumer must not starve the others */ }
      }
    }
    const set = (next) => {
      snapshot = next
      emit()
    }

    /** Manager-owned entries win; Loader-mounted mcp-client rows fill the gaps. */
    const merged = () => {
      const byName = new Map()
      for (const server of managerServers) {
        if (server && typeof server.name === 'string' && server.name !== '') byName.set(server.name, server)
      }
      for (const server of staticServers) {
        if (server && typeof server.name === 'string' && server.name !== '' && !byName.has(server.name)) byName.set(server.name, server)
      }
      return [...byName.values()]
    }

    const stateStatus = () => {
      if (merged().length > 0) return 'ready'
      if (managerStatus === 'error' || staticStatus === 'error') return 'error'
      if (managerStatus === 'idle' || staticStatus === 'idle' || loadingStatic) return 'idle'
      if (managerStatus === 'unavailable') return 'unavailable'
      return 'ready'
    }

    const publish = () => {
      set({ status: stateStatus(), servers: merged(), error: managerError ?? staticError })
    }

    /** A static row's Loader id is the only name the inventory exposes; strip the group prefix and `mcp-`. */
    const staticName = (entry) => {
      const raw = typeof entry?.entryId === 'string' ? entry.entryId : ''
      const id = raw.split(':').pop() ?? raw
      return id.startsWith('mcp-') ? id.slice(4) : id
    }

    const loadStatic = () => {
      const remote = inventory()
      if (!remote || typeof remote.list !== 'function') {
        staticStatus = 'ready'
        staticServers = []
        staticError = null
        publish()
        return
      }
      if (loadingStatic) return
      loadingStatic = true
      staticStatus = 'idle'
      staticError = null
      publish()
      ;(async () => {
        try {
          const result = await remote.list()
          if (result && result.ok === false) {
            throw new Error(result.error?.message ?? result.error ?? 'plugin inventory unavailable')
          }
          const value = result && result.ok === true ? result.value : result
          const entries = Array.isArray(value?.entries) ? value.entries : []
          staticServers = entries
            .filter(entry => entry?.moduleName === '@deepseek-ai/dsh-mcp-client'
              && entry.enabled !== false
              && entry.fiberPhase !== 'failed')
            .map(entry => ({
              name: staticName(entry),
              configured: true,
              status: { state: 'static' },
              entryId: entry.entryId,
            }))
            .filter(entry => entry.name !== '')
          staticStatus = 'ready'
        } catch (failure) {
          staticStatus = 'error'
          staticError = failure?.message ?? String(failure)
        } finally {
          loadingStatic = false
          publish()
        }
      })()
    }

    const start = () => {
      if (running || controller !== null) return
      loadStatic()
      const remote = manager()
      if (!remote || typeof remote.watch !== 'function') {
        managerStatus = 'unavailable'
        managerError = null
        publish()
        return
      }
      running = true
      controller = new AbortController()
      const active = controller
      managerStatus = 'idle'
      managerError = null
      publish()
      ;(async () => {
        try {
          for await (const servers of remote.watch(active.signal)) {
            if (active.signal.aborted) break
            managerServers = Array.isArray(servers) ? servers : []
            managerStatus = 'ready'
            managerError = null
            publish()
          }
        } catch (failure) {
          if (!active.signal.aborted) {
            managerStatus = 'error'
            managerError = failure?.message ?? String(failure)
            publish()
          }
        } finally {
          if (controller === active) {
            controller = null
            running = false
          }
        }
      })()
    }
    const stop = () => {
      if (controller !== null) controller.abort()
      controller = null
      running = false
    }

    return {
      getSnapshot: () => snapshot,
      subscribe(listener) {
        listeners.add(listener)
        if (listeners.size === 1) start()
        return () => {
          listeners.delete(listener)
          if (listeners.size === 0) stop()
        }
      },
      restart(name) {
        const remote = manager()
        if (!remote || typeof remote.restart !== 'function') return Promise.reject(new Error('MCP manager is unavailable'))
        return remote.restart(name)
      },
      refresh() {
        stop()
        managerServers = []
        managerStatus = 'idle'
        managerError = null
        staticServers = []
        staticStatus = 'idle'
        staticError = null
        set({ status: 'idle', servers: [], error: null })
        if (listeners.size > 0) start()
      },
    }
  }

  function stateOf(server) {
    return server?.status?.state ?? 'unknown'
  }

  function statusLabel(server, t) {
    const status = server?.status ?? {}
    switch (status.state) {
      case 'connected': return t('composer.mcp.connected', { count: status.toolCount ?? 0 })
      case 'static': return t('composer.mcp.static')
      case 'connecting': return t('composer.mcp.connecting')
      case 'reconnecting': return t('composer.mcp.reconnecting', { attempt: status.attempt ?? 0, max: status.maxAttempts ?? 0 })
      case 'failed': return t('composer.mcp.failed')
      case 'disabled': return t('composer.mcp.disabled')
      case 'closed': return t('composer.mcp.closed')
      case 'waiting-credentials': return t('composer.mcp.waiting')
      default: return t('composer.mcp.unknown')
    }
  }

  function toneOf(server) {
    switch (stateOf(server)) {
      case 'connected': return undefined
      case 'connecting':
      case 'reconnecting':
      case 'waiting-credentials': return 'warn'
      case 'failed': return 'error'
      default: return 'muted'
    }
  }

  function McpPicker(props) {
    const { sessionId, t, useMcpServers, readSelection, writeSelection, restartServer, refreshServers } = props
    usePickerStyle()
    const state = useMcpServers(snapshot => snapshot)
    const [open, setOpen] = React.useState(false)
    const [selected, setSelected] = React.useState(() => readSelection(sessionId))
    const [actionError, setActionError] = React.useState(null)
    const anchorRef = React.useRef(null)

    React.useEffect(() => {
      setSelected(readSelection(sessionId))
      setActionError(null)
    }, [sessionId])

    const servers = (state?.servers ?? []).filter(server => server.configured !== false)
    const selectedServer = selected === null ? undefined : servers.find(server => server.name === selected)
    const title = t('composer.mcp.title')
    const active = selected !== null && selected !== undefined && selected !== ''
    const status = state?.status ?? 'idle'

    const close = (restoreFocus) => {
      setOpen(false)
      if (restoreFocus) window.requestAnimationFrame(() => anchorRef.current?.querySelector('button')?.focus({ preventScroll: true }))
    }

    const choose = (server) => {
      setSelected(server.name)
      writeSelection(sessionId, server.name)
      setActionError(null)
      close(false)
      if (stateOf(server) === 'failed' && typeof restartServer === 'function') {
        Promise.resolve(restartServer(server.name)).catch((failure) => {
          setActionError(failure?.message ?? String(failure))
        })
      }
    }

    const clear = () => {
      setSelected(null)
      writeSelection(sessionId, null)
      setActionError(null)
      close(false)
    }

    return h('div', { className: 'cfui-pick', ref: anchorRef },
      h(Trigger, {
        icon: ICONS.mcp,
        label: active ? selected : null,
        active,
        tone: selectedServer ? toneOf(selectedServer) : 'muted',
        open,
        title: active ? t('composer.mcp.active', { name: selected }) : t('composer.mcp.select'),
        ariaLabel: active ? t('composer.mcp.aria', { name: selected }) : t('composer.mcp.select'),
        onClick: () => { open ? close(true) : setOpen(true) },
      }),
      h(Menu, {
        open,
        anchorRef,
        onClose: close,
        title,
        help: t('composer.mcp.help'),
        aside: status === 'ready' ? h('b', null, String(servers.length)) : null,
        ariaLabel: title,
      },
        status === 'loading' || status === 'idle' ? h(StatusLine, null, t('composer.mcp.loading')) : null,
        status === 'unavailable' ? h('div', { className: 'cfui-pick-empty' },
          h('b', null, t('composer.mcp.unavailable')),
          h('span', null, t('composer.mcp.unavailableHint')),
        ) : null,
        status === 'error' ? h(ErrorStrip, {
          message: t('composer.mcp.error') + (state.error ? '：' + state.error : ''),
          retryLabel: t('composer.mcp.retry'),
          onRetry: refreshServers,
        }) : null,
        actionError !== null ? h(ErrorStrip, { message: actionError }) : null,
        status === 'ready' && servers.length === 0
          ? h('div', { className: 'cfui-pick-empty' },
            h('b', null, t('composer.mcp.empty')),
            h('span', null, t('composer.mcp.emptyHint')),
          )
          : null,
        servers.length > 0
          ? h('div', { className: 'cfui-pick-list', role: 'group' },
            servers.map(server => h('button', {
              key: server.name,
              type: 'button',
              role: 'menuitemradio',
              'aria-checked': selected === server.name ? 'true' : 'false',
              className: 'cfui-pick-row',
              'data-selected': selected === server.name ? 'true' : 'false',
              title: server.name,
              onClick: () => choose(server),
            },
              h('span', { className: 'cfui-pick-status', 'data-state': stateOf(server), 'aria-hidden': 'true' }),
              h('span', { className: 'cfui-pick-row-main' },
                h('span', { className: 'cfui-pick-name' }, server.name),
                h('span', { className: 'cfui-pick-desc' }, statusLabel(server, t)),
              ),
              selected === server.name ? h('span', { className: 'cfui-pick-mark', 'aria-hidden': 'true' }, ICONS.check) : null,
            )),
          ) : null,
        active ? h(React.Fragment, null,
          h('div', { className: 'cfui-pick-sep', 'aria-hidden': 'true' }),
          h(ClearRow, { label: t('composer.mcp.clear'), onClick: clear }),
        ) : null,
      ),
    )
  }

  function applyMcpPicker(ctx, hooks, store) {
    const mount = (slot, callback) => {
      const dispose = ctx.slots.inject(slot, callback)
      if (hooks && typeof hooks.track === 'function') hooks.track(slot, callback, dispose)
      return dispose
    }
    mount('conversation.input.right', () => ctx.slots.register({
      name: 'conversation.input.right',
      id: 'cfui-mcp',
      order: 21,
      locale: 'clientFrontUi',
      inject: (sessionId) => ({
        sessionId,
        hooks: { mcpServers: store },
        readSelection: id => readString('cfui.mcp.v1.' + id),
        writeSelection: (id, name) => writeString('cfui.mcp.v1.' + id, name),
        restartServer: name => store.restart(name),
        refreshServers: () => store.refresh(),
      }),
    }, McpPicker))
  }

  return { applyMcpPicker, McpPicker, createMcpStore }
}

    const React = require('react')
    const h = React.createElement

    const PACKAGE = 'dsh-client-front-ui'
    const NS = 'clientFrontUi'
    const PANEL_ID = 'client-front-ui'
    const OPEN_KEY = 'cfui.modules.v1'
    const ENABLED_KEY = 'cfui.modules.enabled.v1'
    const ENABLED_DEFAULTS = { font: true, sidebar: true, rail: true, other: true, otherRail: true, otherAnchor: true, otherComposer: true }

    const zh = {
      'panel': '客户端界面拓展',
      'title': '客户端界面拓展',
      'intro': '字体、工作区与其他 UI 组件优化集中在这里；每个模块都可以收起或展开。',
      'module.font.title': '字体控制',
      'module.font.desc': '为界面、代码与终端分别配置中文和西文字体，支持关键字搜索与一键恢复默认。',
      'module.sidebar.title': '工作区拓展',
      'module.sidebar.desc': '将会话侧栏（工作区区域）重构为「最近 / 工作区 / 聊天」三段式结构，让多项目/对话管理更高效。',
      'module.rail.title': '插件边栏',
      'module.rail.desc': '收纳工作区的插件 / 自动化功能 / dshLogo 等入口至左侧边栏，释放工作区更多垂直空间',
      'module.other.title': '其他 UI 组件优化',
      'other.anchor.title': '对话轮次导航条美化',
      'other.composer.title': '对话框优化',
      'composer.skill.title': '选择技能',
      'composer.skill.select': '选择技能',
      'composer.skill.active': '当前技能：{name}',
      'composer.skill.aria': '选择技能，当前：{name}',
      'composer.skill.search': '搜索技能',
      'composer.skill.loading': '正在加载技能…',
      'composer.skill.error': '技能加载失败',
      'composer.skill.retry': '重试',
      'composer.skill.empty': '暂无可用技能',
      'composer.skill.emptyHint': '安装带技能的插件后，可在这里直接选用。',
      'composer.skill.clear': '不使用技能',
      'composer.skill.unavailable': '当前部署没有提供技能目录。',
      'composer.skill.userOnly': '仅手动调用',
      'composer.mcp.title': 'MCP 服务器',
      'composer.mcp.select': '选择 MCP 服务器',
      'composer.mcp.aria': '选择 MCP 服务器，当前：{name}',
      'composer.mcp.active': '当前 MCP：{name}',
      'composer.mcp.loading': '正在读取 MCP 服务器…',
      'composer.mcp.error': 'MCP 服务器读取失败',
      'composer.mcp.retry': '重试',
      'composer.mcp.empty': '暂无 MCP 服务器',
      'composer.mcp.emptyHint': '在设置中配置 MCP 服务器后，可在这里查看连接状态。',
      'composer.mcp.unavailable': '当前部署未启用 MCP 管理器',
      'composer.mcp.unavailableHint': '安装并启用 MCP 管理器后，这里会列出服务器。',
      'composer.mcp.clear': '不使用 MCP',
      'composer.mcp.static': '静态',
      'composer.mcp.help': '展示已启用的 MCP，配置文件接入项标记为「静态」。',
      'composer.mcp.connected': '已连接 · {count} 个工具',
      'composer.mcp.connecting': '连接中…',
      'composer.mcp.reconnecting': '重连中 · {attempt}/{max}',
      'composer.mcp.failed': '连接失败 · 点击重试并选用',
      'composer.mcp.disabled': '已停用',
      'composer.mcp.closed': '未连接',
      'composer.mcp.waiting': '等待凭据',
      'composer.mcp.unknown': '状态未知',
      'module.expand': '展开',
      'module.collapse': '收起',
      'module.enabled': '已启用',
      'module.disabled': '已停用',
      'settings.feature': '功能',
      'settings.state': '状态',
      'changelog': '更新日志',
      'changelog.count': '{count} 条更新',
    }

    const en = {
      'panel': 'Client Front UI',
      'title': 'Client Front UI',
      'intro': 'Fonts, workspace and other UI polish in one place. Each module collapses and expands.',
      'module.font.title': 'Fonts',
      'module.font.desc': 'Pick Chinese and Latin typefaces for the interface, code, and terminal, with keyword search and one-click reset.',
      'module.sidebar.title': 'Workspace extension',
      'module.sidebar.desc': 'Rebuilds the session sidebar (the workspace area) into Recent / Workspaces / Chats, so many projects and conversations are easier to manage.',
      'module.rail.title': 'Plugin rail',
      'module.rail.desc': 'Tucks the plugin, automation and DSH logo entries into the left rail, freeing up vertical space in the workspace',
      'module.other.title': 'Other UI enhancements',
      'other.anchor.title': 'Turn navigation polish',
      'other.composer.title': 'Composer polish',
      'composer.skill.title': 'Choose a skill',
      'composer.skill.select': 'Choose a skill',
      'composer.skill.active': 'Active skill: {name}',
      'composer.skill.aria': 'Choose a skill, active: {name}',
      'composer.skill.search': 'Search skills',
      'composer.skill.loading': 'Loading skills…',
      'composer.skill.error': 'Could not load skills',
      'composer.skill.retry': 'Retry',
      'composer.skill.empty': 'No skills available',
      'composer.skill.emptyHint': 'Install a plugin that ships skills to pick one here.',
      'composer.skill.clear': 'Clear skill',
      'composer.skill.unavailable': 'This deployment has no skill catalog.',
      'composer.skill.userOnly': 'Manual only',
      'composer.mcp.title': 'MCP servers',
      'composer.mcp.select': 'Choose an MCP server',
      'composer.mcp.aria': 'Choose an MCP server, active: {name}',
      'composer.mcp.active': 'Active MCP: {name}',
      'composer.mcp.loading': 'Reading MCP servers…',
      'composer.mcp.error': 'Could not read MCP servers',
      'composer.mcp.retry': 'Retry',
      'composer.mcp.empty': 'No MCP servers',
      'composer.mcp.emptyHint': 'Configure MCP servers in Settings to see their status here.',
      'composer.mcp.unavailable': 'MCP manager is not mounted',
      'composer.mcp.unavailableHint': 'Install and enable the MCP manager to list servers here.',
      'composer.mcp.clear': 'Clear MCP',
      'composer.mcp.static': 'Static',
      'composer.mcp.help': 'Shows enabled MCP servers; config-file entries are marked "Static".',
      'composer.mcp.connected': 'Connected · {count} tools',
      'composer.mcp.connecting': 'Connecting…',
      'composer.mcp.reconnecting': 'Reconnecting · {attempt}/{max}',
      'composer.mcp.failed': 'Connection failed · click to retry and use',
      'composer.mcp.disabled': 'Disabled',
      'composer.mcp.closed': 'Not connected',
      'composer.mcp.waiting': 'Waiting for credentials',
      'composer.mcp.unknown': 'Unknown state',
      'module.expand': 'Expand',
      'module.collapse': 'Collapse',
      'module.enabled': 'Enabled',
      'module.disabled': 'Disabled',
      'settings.feature': 'Feature',
      'settings.state': 'State',
      'changelog': 'Changelog',
      'changelog.count': '{count} updates',
    }

    const HINT_CSS = `
.cfui-hint-tip{position:fixed;z-index:1200;max-width:240px;padding:8px 11px;border:0;border-radius:10px;background:linear-gradient(135deg,color-mix(in srgb,#fff 12%,transparent),transparent 46%),color-mix(in srgb,var(--dsw-alias-bg-layer-1,#fff) 76%,transparent);box-shadow:0 8px 28px rgba(0,0,0,.24),inset 0 0 0 1px color-mix(in srgb,var(--dsw-alias-label-primary,#1f2329) 10%,transparent),inset 0 1px 0 color-mix(in srgb,#fff 28%,transparent);color:var(--dsw-alias-label-primary,#1f2329);font-size:11px;line-height:17px;font-weight:400;letter-spacing:0;white-space:normal;overflow-wrap:anywhere;pointer-events:none;-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4)}
`

    const CSS = `
.cfui-page{height:100%;box-sizing:border-box;overflow-y:auto;background:var(--dsw-alias-bg-base,#fff);color:var(--dsw-alias-label-primary,#1f2329)}
.cfui-inner{width:100%;max-width:1080px;margin:0 auto;padding:28px clamp(16px,3vw,40px) 48px;box-sizing:border-box;display:flex;flex-direction:column;gap:20px}
.cfui-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap}
.cfui-head-text{min-width:0}
.cfui-title{margin:0;font-size:20px;font-weight:500;line-height:28px}
.cfui-intro{margin:4px 0 0;color:var(--dsw-alias-label-secondary,#61666d);font-size:13px;line-height:20px}
.cfui-actions{flex:none;display:flex;align-items:center;gap:8px;padding-top:2px}
.cfui-config{display:flex;flex-direction:column;gap:12px;padding:2px 0 4px}
.cfui-mod{border:.5px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));border-radius:12px;background:var(--dsw-alias-bg-layer-1,#fff);overflow:hidden}
.cfui-mod-head{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:14px 18px;color:inherit;font:inherit}
.cfui-mod-main{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:2px 0;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.cfui-mod-main:focus-visible{outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary,#2f6bff) 25%,transparent);border-radius:6px}
.cfui-mod-icon{flex:none;width:32px;height:32px;border-radius:9px;display:inline-flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--dsw-alias-brand-primary,#2f6bff) 10%,transparent);color:var(--dsw-alias-brand-primary,#2f6bff)}
.cfui-mod-text{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.cfui-mod-title{font-size:14px;font-weight:500;line-height:20px}
.cfui-mod-desc{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary,#61666d);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.cfui-chev{flex:none;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;padding:0;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-tertiary,#8a919c);cursor:pointer}
.cfui-chev:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary,#1f2329) 6%,transparent);color:var(--dsw-alias-label-secondary,#61666d)}
.cfui-chev svg{transition:transform .15s ease}
.cfui-mod.is-open .cfui-chev svg{transform:rotate(180deg)}
.cfui-mod-switch{flex:none;position:relative;display:inline-flex;align-items:center;width:34px;height:20px;cursor:pointer}
.cfui-mod-switch input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.cfui-switch-track{position:relative;display:block;width:34px;height:20px;border-radius:10px;background:var(--dsw-alias-interactive-bg-active,rgba(127,127,127,.28));box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l3,rgba(127,127,127,.35));transition:background .15s ease,box-shadow .15s ease}
.cfui-switch-track::after{content:'';position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:var(--dsw-alias-label-primary,#1f2329);box-shadow:0 1px 2px rgba(0,0,0,.3),0 0 0 .5px rgba(0,0,0,.08);transition:transform .15s ease,background .15s ease}
.cfui-mod-switch input:checked + .cfui-switch-track{background:var(--dsw-alias-brand-primary,#2f6bff);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dsw-alias-label-primary-foreground,#fff) 18%,transparent)}
.cfui-mod-switch input:checked + .cfui-switch-track::after{background:var(--dsw-alias-label-primary-foreground,#fff);transform:translateX(14px)}
.cfui-mod-switch input:focus-visible + .cfui-switch-track{box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary,#2f6bff) 25%,transparent)}
.cfui-mod-body{padding:16px 18px 18px;border-top:.5px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))}
/* The session-sidebar settings keep their component, but render as the same
   bordered table the font module uses: one row per feature, switch on the right. */
.cfui-mod-body .dswb-group{gap:0}
.cfui-settings-head{display:flex;align-items:center;justify-content:space-between;padding:10px 18px;border:.5px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));border-bottom:0;border-radius:12px 12px 0 0;background:var(--dsw-alias-bg-layer-2,#f5f6f8);color:var(--dsw-alias-label-secondary,#61666d);font-size:12px;line-height:18px}
.cfui-settings-head + .dswb-group .dswb-cards{border-radius:0 0 12px 12px}
.cfui-feature-list{overflow:hidden;border:.5px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));border-top:0;border-radius:0 0 12px 12px;background:var(--dsw-alias-bg-layer-1,#fff)}
.cfui-feature-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 18px;border-bottom:.5px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08));background:transparent}
.cfui-feature-row:last-child{border-bottom:0}
.cfui-feature-name{min-width:0;font-size:14px;font-weight:500;line-height:20px}
.cfui-mod-body .dswb-group-title{display:none}
.cfui-mod-body .dswb-cards{gap:0;border:.5px solid var(--dsw-alias-border-l2,rgba(0,0,0,.12));border-radius:12px;overflow:hidden;background:var(--dsw-alias-bg-layer-1,#fff)}
.cfui-mod-body .dswb-card{margin:0;border-radius:0;border-bottom:.5px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08));background:transparent}
.cfui-mod-body .dswb-card:last-child{border-bottom:0}
.cfui-mod-body .dswb-card.is-switch:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary,#1f2329) 4%,transparent)}
.cfui-mod-body .dswb-card.is-switch .dswb-card-head{display:flex;flex-direction:row-reverse;align-items:center;gap:16px;width:100%;box-sizing:border-box;padding:14px 18px}
.cfui-mod-body .dswb-card-title{flex:1;min-width:0;font-size:14px;font-weight:500;line-height:20px}
.cfui-mod-body .dswb-switch{appearance:none;-webkit-appearance:none;position:relative;flex:none;width:34px;height:20px;margin:0;border:0;border-radius:10px;background:var(--dsw-alias-interactive-bg-active,rgba(127,127,127,.28));box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l3,rgba(127,127,127,.35));cursor:pointer;transition:background .15s ease,box-shadow .15s ease}
.cfui-mod-body .dswb-switch::after{content:'';position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:var(--dsw-alias-label-primary,#1f2329);box-shadow:0 1px 2px rgba(0,0,0,.3),0 0 0 .5px rgba(0,0,0,.08);transition:transform .15s ease,background .15s ease}
.cfui-mod-body .dswb-switch:checked{background:var(--dsw-alias-brand-primary,#2f6bff);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dsw-alias-label-primary-foreground,#fff) 18%,transparent)}
.cfui-mod-body .dswb-switch:checked::after{background:var(--dsw-alias-label-primary-foreground,#fff);transform:translateX(14px)}
.cfui-mod-body .dswb-switch:focus-visible{outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary,#2f6bff) 25%,transparent)}
.cfui-log{border-top:.5px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08));padding-top:12px;display:flex;flex-direction:column}
.cfui-log-toggle{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;padding:8px 10px;margin:0 -10px;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
.cfui-log-toggle:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary,#1f2329) 5%,transparent)}
.cfui-log-title{flex:none;font-size:14px;font-weight:500;line-height:20px}
.cfui-log-count{flex:1;color:var(--dsw-alias-label-secondary,#61666d);font-size:12px;line-height:18px}
.cfui-log-chev{flex:none;display:inline-flex;color:var(--dsw-alias-label-secondary,#61666d);transition:transform .15s ease}
.cfui-log-toggle[aria-expanded="true"] .cfui-log-chev{transform:rotate(180deg)}
.cfui-log-list{display:flex;flex-direction:column;padding:4px 0 0}
.cfui-log-entry{display:flex;flex-direction:column;gap:6px;padding:12px 0;border-bottom:.5px solid var(--dsw-alias-border-l1,rgba(0,0,0,.08))}
.cfui-log-entry:last-child{border-bottom:none;padding-bottom:2px}
.cfui-log-entry-head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.cfui-log-name{font-size:13px;font-weight:500;line-height:20px}
.cfui-log-time{color:var(--dsw-alias-label-secondary,#61666d);font-size:12px;line-height:18px;font-variant-numeric:tabular-nums}
.cfui-log-sep{color:var(--dsw-alias-label-secondary,#61666d);opacity:.6;font-size:12px;line-height:18px}
.cfui-log-items{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:2px}
.cfui-log-items li{position:relative;padding-left:13px;color:var(--dsw-alias-label-secondary,#61666d);font-size:12px;line-height:18px}
.cfui-log-items li::before{content:'-';position:absolute;left:1px;top:0;color:var(--dsw-alias-label-secondary,#61666d);opacity:.65}
@media (max-width:660px){.cfui-inner{padding-top:20px}.cfui-mod-body{padding:14px 14px 16px}}
`

    const CHANGELOG = [
      {
        time: '2026-12-02 10:20',
        title: '0.5.1——2026-12-02 10:20',
        lines: [
          '修复「新增工作区」在 Host 仅提供浏览式目录选择时直接报错的问题',
          '桌面端优先使用系统文件夹选择框；其余环境回退到官方工作区选择器',
        ],
      },
      {
        time: '2026-11-27 10:04',
        title: '0.5.0——2026-11-27 10:04',
        lines: [
          '插件边栏从模块降为「其他 UI 组件优化」下的功能',
          '「对话框优化」：模型选择器改用脑图图标',
          '「对话框优化」新增技能选择器：锤子图标，选择后把 /技能名 写入输入框',
          '「对话框优化」新增 MCP 选择器：链接图标，读取 MCP 管理器，显示连接与工具状态',
          '两个选择器沿用模型按钮的图标尺寸与线宽，选中后以图标、名称和小圆点低调提示',
        ],
      },
      {
        time: '2026-11-25 15:47',
        title: '0.4.0——2026-11-25 15:47',
        lines: [
          '新增「其他 UI 组件优化」模块',
          '对话轮次导航：锚点条等长，悬停时按距离形成曲线',
          '模块内增加「对话轮次导航条美化」开关',
          '模块开关适配深色 / 浅色主题',
        ],
      },
      {
        time: '2026-11-25 11:48',
        title: '0.3.3——2026-11-25 11:48',
        lines: [
          '增加右键菜单与悬停卡片对深色主题适配',
          '触发悬停卡片时移动鼠标保持悬停卡片状态',
        ],
      },
      {
        time: '2026-11-24 15:00',
        title: '0.3.1——2026-11-24 15:00',
        lines: [
          '新增 MIT LICENSE，并在 package.json 声明 license',
          '补充中英文 README 与仓库元数据',
        ],
      },
      {
        time: '2026-11-24 10:35',
        title: '0.3.0——2026-11-24 10:35',
        lines: [
          '一个图标栏入口、一个配置页，字体控制 / 工作区拓展 / 插件边栏三个模块',
          '每个模块可独立启停、收起展开',
          '工作区 8 个开关改成「功能 / 状态」表格',
          '字体模块加入字体库、搜索、已安装筛选与恢复默认',
        ],
      },
    ]

    const OPEN_DEFAULTS = { font: true, sidebar: true, rail: true, other: true, log: false }

    function readOpenMap() {
      const fallback = { ...OPEN_DEFAULTS }
      if (typeof window === 'undefined') return fallback
      try {
        const raw = window.localStorage.getItem(OPEN_KEY)
        if (raw === null) return fallback
        const stored = JSON.parse(raw)
        if (stored === null || typeof stored !== 'object') return fallback
        for (const key of Object.keys(OPEN_DEFAULTS)) {
          if (typeof stored[key] === 'boolean') fallback[key] = stored[key]
        }
      } catch (error) {
        // localStorage can be unavailable; the defaults stay in memory.
      }
      return fallback
    }

    function writeOpenMap(value) {
      if (typeof window === 'undefined') return
      try {
        window.localStorage.setItem(OPEN_KEY, JSON.stringify(value))
      } catch (error) {
        // Keep the in-memory state when storage is unavailable.
      }
    }

    function useOpenMap() {
      const [open, setOpen] = React.useState(readOpenMap)
      const toggle = React.useCallback((id) => {
        setOpen((previous) => {
          const next = { ...previous, [id]: !previous[id] }
          writeOpenMap(next)
          return next
        })
      }, [])
      return [open, toggle]
    }

    // ---------------------------------------------------------- module switches

    function readEnabledMap() {
      const fallback = { ...ENABLED_DEFAULTS }
      if (typeof window === 'undefined') return fallback
      try {
        const raw = window.localStorage.getItem(ENABLED_KEY)
        if (raw === null) return fallback
        const stored = JSON.parse(raw)
        if (stored === null || typeof stored !== 'object') return fallback
        for (const key of Object.keys(ENABLED_DEFAULTS)) {
          if (typeof stored[key] === 'boolean') fallback[key] = stored[key]
        }
        // The rail used to be its own module. Carry its old switch into the
        // feature-level switch the first time the new shape is loaded.
        if (typeof stored.otherRail !== 'boolean' && typeof stored.rail === 'boolean') {
          fallback.otherRail = stored.rail
        }
      } catch (error) {
        // localStorage can be unavailable; the defaults stay in memory.
      }
      return fallback
    }

    let enabledSnapshot = readEnabledMap()
    const enabledListeners = new Set()

    function readEnabledSnapshot() {
      return enabledSnapshot
    }

    function subscribeEnabled(listener) {
      enabledListeners.add(listener)
      return () => {
        enabledListeners.delete(listener)
      }
    }

    function setModuleEnabled(id, enabled) {
      if (enabledSnapshot[id] === Boolean(enabled)) return
      enabledSnapshot = { ...enabledSnapshot, [id]: Boolean(enabled) }
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(ENABLED_KEY, JSON.stringify(enabledSnapshot))
        } catch (error) {
          // Keep the in-memory state when storage is unavailable.
        }
      }
      for (const listener of [...enabledListeners]) listener()
    }

    function useEnabledMap() {
      return React.useSyncExternalStore(subscribeEnabled, readEnabledSnapshot, readEnabledSnapshot)
    }

    //#region icons

    /** One outline glyph on the same 24px grid the shipped icons use. */
    function glyph(size, children) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
      }, children)
    }

    /**
     * The one rail mark for the merged plugin: a browser window whose
     * bottom-right corner opens into a small sparkle.
     */
    function PanelIcon(props) {
      const size = props && typeof props.size === 'number' ? props.size : 20
      const spark = 'M0-1C0.08-0.28 0.28-0.08 1 0C0.28 0.08 0.08 0.28 0 1C-0.08 0.28-0.28 0.08-1 0C-0.28-0.08-0.08-0.28 0-1Z'
      return glyph(size, [
        h('defs', { key: 'defs' },
          h('mask', {
            key: 'cut',
            id: 'cfui-rail-cut',
            maskUnits: 'userSpaceOnUse',
            x: 0,
            y: 0,
            width: 24,
            height: 24,
          },
            h('rect', { key: 'full', width: 24, height: 24, fill: '#FFFFFF', stroke: 'none' }),
            h('path', {
              key: 'gap',
              d: spark,
              transform: 'translate(19.2 18.4) scale(4.86)',
              fill: '#000000',
              stroke: 'none',
            }),
          ),
        ),
        h('g', { key: 'frame', mask: 'url(#cfui-rail-cut)' },
          h('rect', { key: 'window', x: 3.2, y: 4.6, width: 16.2, height: 13.8, rx: 2.6 }),
          h('path', { key: 'bar', d: 'M3.2 9.2h16.2' }),
        ),
        h('path', {
          key: 'spark',
          d: spark,
          transform: 'translate(19.2 18.4) scale(3.35)',
          fill: 'currentColor',
          stroke: 'none',
        }),
      ])
    }

    const CHEVRON = h('svg', {
      width: 14,
      height: 14,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    }, h('path', { d: 'm6 9.5 6 6 6-6' }))

    const ICON_FONT = h('svg', {
      width: 19, height: 19, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    },
      h('path', { d: 'M2.8 18.2 7.2 5.8 11.6 18.2' }),
      h('path', { d: 'M4.3 13.9h5.8' }),
      h('circle', { cx: 18.1, cy: 15, r: 3 }),
      h('path', { d: 'M21.1 12v6.2' }),
    )

    const ICON_SIDEBAR = h('svg', {
      width: 19, height: 19, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    },
      h('circle', { cx: 5.6, cy: 7.6, r: 1.05, fill: 'currentColor', stroke: 'none' }),
      h('circle', { cx: 5.6, cy: 12, r: 1.05, fill: 'currentColor', stroke: 'none' }),
      h('circle', { cx: 5.6, cy: 16.4, r: 1.05, fill: 'currentColor', stroke: 'none' }),
      h('path', { d: 'M10 7.6h9' }),
      h('path', { d: 'M10 12h6.6' }),
      h('path', { d: 'M10 16.4h4.2' }),
    )

    /** The old plugin-sidebar mark: the rail on the left, the plug on the right. */
    const ICON_RAIL = h('svg', {
      width: 19, height: 19, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    },
      h('rect', { key: 'rail', x: 3.2, y: 4.2, width: 5.2, height: 15.6, rx: 2.4 }),
      h('circle', { key: 'd1', cx: 5.8, cy: 8, r: 0.85, fill: 'currentColor', stroke: 'none' }),
      h('circle', { key: 'd2', cx: 5.8, cy: 12, r: 0.85, fill: 'currentColor', stroke: 'none' }),
      h('circle', { key: 'd3', cx: 5.8, cy: 16, r: 0.85, fill: 'currentColor', stroke: 'none' }),
      h('rect', { key: 'plug', x: 12.8, y: 9.4, width: 6.8, height: 6.2, rx: 1.6 }),
      h('path', { key: 'pin-a', d: 'M14.7 6.6v2.8' }),
      h('path', { key: 'pin-b', d: 'M17.7 6.6v2.8' }),
      h('path', { key: 'cord', d: 'M16.2 15.6v2.2' }),
    )

    /** A small component grid with one accent tile: the "other" bucket. */
    const ICON_OTHER = h('svg', {
      width: 19, height: 19, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    },
      h('rect', { key: 'a', x: 3.4, y: 3.4, width: 7, height: 7, rx: 2 }),
      h('rect', { key: 'b', x: 13.6, y: 3.4, width: 7, height: 7, rx: 2 }),
      h('rect', { key: 'c', x: 3.4, y: 13.6, width: 7, height: 7, rx: 2 }),
      h('path', { key: 'd', d: 'M17.1 14.4v5' }),
      h('path', { key: 'e', d: 'M14.6 16.9h5' }),
    )

    //#endregion

    // ---------------------------------------------------------- turn navigation polish

    const TURN_RAIL_ATTR = 'data-cfui-turn-rail'
    const TURN_RAIL_STYLE_ATTR = 'data-cfui-turn-rail-style'

    const TURN_RAIL_CSS = `
[${TURN_RAIL_ATTR}] button[data-index]::before{
  transform:translateY(-50%) scaleX(var(--cfui-turn-scale,.45)) !important;
  transform-origin:100% 50%;
  transition:transform 200ms cubic-bezier(.22,1.6,.36,1),background-color .14s;
  will-change:transform;
}
@media (prefers-reduced-motion:reduce){
  [${TURN_RAIL_ATTR}] button[data-index]::before{transition:none}
}
`

    /**
     * Turn navigation is an official Chat component. This module only observes
     * its DOM: it adds one temporary attribute to the nav, one style tag, and
     * per-mark CSS variables. Removing them restores the official component.
     */
    function createTurnRailPolish() {
      const doc = typeof document === 'undefined' ? null : document
      const BASE = 0.45
      const PEAK = 1.3
      const SIGMA = 1.9
      let enabled = false
      let nav = null
      let observer = null
      let frame = 0
      let style = null
      let lastIndex = -1
      let lastCount = 0

      const raf = (fn) => {
        if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
          return window.requestAnimationFrame(fn)
        }
        return typeof window !== 'undefined' ? window.setTimeout(fn, 16) : 0
      }
      const caf = (id) => {
        if (!id) return
        if (typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
          window.cancelAnimationFrame(id)
        } else if (typeof window !== 'undefined') {
          window.clearTimeout(id)
        }
      }

      function ensureStyle() {
        if (!doc || !doc.head) return
        if (style && style.isConnected) return
        style = doc.createElement('style')
        style.setAttribute(TURN_RAIL_STYLE_ATTR, '')
        style.textContent = TURN_RAIL_CSS
        doc.head.appendChild(style)
      }

      function marksOf(node) {
        if (!node || typeof node.querySelectorAll !== 'function') return []
        return Array.from(node.querySelectorAll('button[data-index]'))
      }

      function clearMarks(node) {
        for (const mark of marksOf(node)) mark.style.removeProperty('--cfui-turn-scale')
      }

      function findNav() {
        if (!doc || typeof doc.querySelectorAll !== 'function') return null
        const candidates = []
        for (const node of doc.querySelectorAll('nav')) {
          const buttons = Array.from(node.querySelectorAll('button[data-index]'))
          if (buttons.length === 0) continue
          let turnRail = false
          for (const button of buttons) {
            if (button.hasAttribute('aria-describedby')) {
              turnRail = true
              break
            }
            if (typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') continue
            const computed = window.getComputedStyle(button)
            const height = parseFloat(computed.height)
            if (computed.position === 'absolute' && Number.isFinite(height) && height <= 12) {
              turnRail = true
              break
            }
          }
          if (turnRail) candidates.push(node)
        }
        if (candidates.length === 0) return null
        for (const node of candidates) {
          if (typeof node.getBoundingClientRect !== 'function') continue
          const rect = node.getBoundingClientRect()
          if (rect.width > 0 && rect.height > 0) return node
        }
        return candidates[0]
      }

      function onPointerMove(event) {
        if (!enabled || !nav) return
        const marks = marksOf(nav)
        if (marks.length === 0) return
        let index = -1
        const target = event.target && typeof event.target.closest === 'function'
          ? event.target.closest('button[data-index]')
          : null
        if (target && nav.contains(target)) index = marks.indexOf(target)
        if (index < 0) {
          let nearest = Infinity
          for (let i = 0; i < marks.length; i++) {
            const rect = marks[i].getBoundingClientRect()
            const distance = Math.abs(event.clientY - (rect.top + rect.height / 2))
            if (distance < nearest) {
              nearest = distance
              index = i
            }
          }
        }
        if (index < 0) return
        if (index === lastIndex && marks.length === lastCount) return
        lastIndex = index
        lastCount = marks.length
        for (let i = 0; i < marks.length; i++) {
          const distance = Math.abs(i - index)
          const weight = Math.exp(-(distance * distance) / (2 * SIGMA * SIGMA))
          marks[i].style.setProperty('--cfui-turn-scale', (BASE + (PEAK - BASE) * weight).toFixed(3))
        }
      }

      function onPointerLeave() {
        if (!nav) return
        clearMarks(nav)
        lastIndex = -1
        lastCount = 0
      }

      function attach() {
        if (!nav) return
        nav.addEventListener('pointermove', onPointerMove, { passive: true })
        nav.addEventListener('pointerleave', onPointerLeave, { passive: true })
      }

      function detach() {
        if (!nav) return
        nav.removeEventListener('pointermove', onPointerMove)
        nav.removeEventListener('pointerleave', onPointerLeave)
      }

      function sync() {
        if (!enabled || !doc) return
        const next = findNav()
        if (next !== nav) {
          detach()
          if (nav) {
            nav.removeAttribute(TURN_RAIL_ATTR)
            clearMarks(nav)
          }
          nav = next
          lastIndex = -1
          lastCount = 0
          if (nav) {
            ensureStyle()
            nav.setAttribute(TURN_RAIL_ATTR, 'on')
            attach()
          }
          return
        }
        if (nav) {
          ensureStyle()
          if (!nav.hasAttribute(TURN_RAIL_ATTR)) nav.setAttribute(TURN_RAIL_ATTR, 'on')
        }
      }

      function schedule() {
        if (!enabled || frame) return
        frame = raf(() => {
          frame = 0
          sync()
        })
      }

      function start() {
        if (enabled || !doc) return
        enabled = true
        ensureStyle()
        sync()
        if (typeof MutationObserver !== 'undefined' && doc.documentElement) {
          observer = new MutationObserver(() => {
            lastIndex = -1
            lastCount = 0
            schedule()
          })
          observer.observe(doc.documentElement, { childList: true, subtree: true })
        }
      }

      function stop() {
        enabled = false
        caf(frame)
        frame = 0
        if (observer) {
          observer.disconnect()
          observer = null
        }
        detach()
        if (nav) {
          nav.removeAttribute(TURN_RAIL_ATTR)
          clearMarks(nav)
          nav = null
        }
        if (doc && typeof doc.querySelectorAll === 'function') {
          for (const node of doc.querySelectorAll('[' + TURN_RAIL_ATTR + ']')) {
            node.removeAttribute(TURN_RAIL_ATTR)
            clearMarks(node)
          }
          for (const node of doc.querySelectorAll('style[' + TURN_RAIL_STYLE_ATTR + ']')) node.remove()
        }
        style = null
        lastIndex = -1
        lastCount = 0
      }

      return {
        setEnabled(value) {
          if (value) start()
          else stop()
        },
        dispose() {
          stop()
        },
      }
    }

    // ---------------------------------------------------------- composer polish

    const MODEL_TRIGGER_ATTR = 'data-cfui-model-trigger'
    const COMPOSER_STYLE_ATTR = 'data-cfui-composer-style'

    /** Model selection mark supplied at 20 px. */
    const MODEL_ICON_URL = 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAABmJLR0QA/wD/AP+gvaeTAAACZElEQVQ4ja2Uz0tUURTHP+dNvaYRqskhiog2rpIgmDYW5CrbtMg0+kX0B1ibgQkSdM48/AENRLgYKGkThBDkogwXghlJVtCmRWBBm5aCSDaZ5tzjYt7IOIw6C79w4XHuvR/O99zzDuywpFZQVX3P81rMLGpmM6r6O4zvE5EWEfnnnJtR1ZVtgUEQJJ1zo0Ac+A9EgFS4/RAoAruBBc/z2nt7e79U3veqMos558aAUSChqgkR6QLyQF5EulQ1ASSAl865MVWNbQoEOoEVIB3asUwm8xwYAUbCbwv30uHZzppAVfWBC0ABuFRVjpVwVbpZBT4Bt1S1aQMwl8s1AJPAOeAbkFfVcTZ5tLJEZBgw4GsQBK3rwEKhcA9oBE6qaqfv+81AUlU7tgJmMpkJVW0DHjnn8pWWr4nIA1VdAOju7p4DpoDkVsCyIpHIMHBiYGCgcVcYOyYi36vsPKkHBmBmBwCLRqN/y8A559zRajv1Ap1zd4CJVCq1VAZOADeBF3UyJKxvEmgArnuedxbCGkYikRxwPpvNttcJG6fU7E2UOsFEZGEd2NPTMwu8NbNT29HKmfm+36yqV1T1LvC5WCzeXgeG2isif+rIMAlMhZ1Q1g/gcDVw2sxuDA0N7allk9JAQEQmKzugv7//CHAR+Fg+CMDg4GB8eXn5A7AoIk/NbL+I/IrH46Pz8/OzwCGgTVWnAbLZ7FUz6wDagPdAu6qubvi1Quh9oBVYCu0tAnPAa0oDYQw4CJwGHovIOzN7o6puQ4a11NfXd7xYLJ6JxWKv0ul0IQiCFufcZUoD5Jmq/tzq/o5oDcT+6+tab/vfAAAAAElFTkSuQmCC")'

    const COMPOSER_CSS = `
[${MODEL_TRIGGER_ATTR}]{gap:0;padding:0;width:28px;min-width:28px;height:28px;flex:none;justify-content:center}
[${MODEL_TRIGGER_ATTR}] > *{display:none !important}
[${MODEL_TRIGGER_ATTR}]::before{content:"";display:block;width:20px;height:20px;flex:none;background:currentColor;-webkit-mask:${MODEL_ICON_URL} center/20px 20px no-repeat;mask:${MODEL_ICON_URL} center/20px 20px no-repeat}
`

    /**
     * The model seat is an official composer button. This layer only tags that
     * button and hides its text through scoped CSS; removing the tag restores it.
     */
    function createComposerPolish() {
      const doc = typeof document === 'undefined' ? null : document
      let enabled = false
      let observer = null
      let frame = 0
      let style = null

      const raf = (fn) => {
        if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
          return window.requestAnimationFrame(fn)
        }
        return typeof window !== 'undefined' ? window.setTimeout(fn, 16) : 0
      }
      const caf = (id) => {
        if (!id) return
        if (typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
          window.cancelAnimationFrame(id)
        } else if (typeof window !== 'undefined') {
          window.clearTimeout(id)
        }
      }

      function ensureStyle() {
        if (!doc || !doc.head) return
        if (style && style.isConnected) return
        style = doc.createElement('style')
        style.setAttribute(COMPOSER_STYLE_ATTR, '')
        style.textContent = COMPOSER_CSS
        doc.head.appendChild(style)
      }

      function findTriggers() {
        if (!doc || typeof doc.querySelectorAll !== 'function') return []
        const result = []
        for (const card of doc.querySelectorAll('[data-composer-card]')) {
          for (const button of card.querySelectorAll('button[aria-haspopup="menu"]')) {
            if (button.querySelector('[data-provider-id][data-model-id]')) result.push(button)
          }
        }
        return result
      }

      function sync() {
        if (!enabled || !doc || typeof doc.querySelectorAll !== 'function') return
        const next = new Set(findTriggers())
        for (const node of doc.querySelectorAll('[' + MODEL_TRIGGER_ATTR + ']')) {
          if (!next.has(node)) node.removeAttribute(MODEL_TRIGGER_ATTR)
        }
        for (const node of next) node.setAttribute(MODEL_TRIGGER_ATTR, 'on')
      }

      function schedule() {
        if (!enabled || frame) return
        frame = raf(() => {
          frame = 0
          sync()
        })
      }

      function start() {
        if (enabled || !doc) return
        enabled = true
        ensureStyle()
        sync()
        if (typeof MutationObserver !== 'undefined' && doc.documentElement) {
          observer = new MutationObserver(schedule)
          observer.observe(doc.documentElement, { childList: true, subtree: true })
        }
      }

      function stop() {
        enabled = false
        caf(frame)
        frame = 0
        if (observer) {
          observer.disconnect()
          observer = null
        }
        if (doc && typeof doc.querySelectorAll === 'function') {
          for (const node of doc.querySelectorAll('[' + MODEL_TRIGGER_ATTR + ']')) node.removeAttribute(MODEL_TRIGGER_ATTR)
          for (const node of doc.querySelectorAll('style[' + COMPOSER_STYLE_ATTR + ']')) node.remove()
        }
        style = null
      }

      return {
        setEnabled(value) {
          if (value) start()
          else stop()
        },
        dispose() {
          stop()
        },
      }
    }

    /**
     * One glass tip for every plugin-owned `title` in the merged UI: the rail,
     * the workspace sidebar, the font page and this bundle's own pages. The
     * native browser tooltip is removed only while the pointer is inside the
     * element, so the accessible attribute comes back on leave.
     */
    function createGlassHints() {
      const doc = typeof document === 'undefined' ? null : document
      const ownedPrefixes = ['dsh-plugin-sidebar', 'dswb-', 'fsx-', 'cfui-']
      let installed = false
      let style = null
      let tip = null
      let current = null

      const isOwned = (node) => {
        for (let el = node; el && el !== doc.body; el = el.parentElement) {
          if (typeof el.hasAttribute === 'function' && el.hasAttribute('data-cfui-model-trigger')) return true
          const list = el.classList
          if (!list) continue
          for (const name of list) {
            if (ownedPrefixes.some((prefix) => name.startsWith(prefix))) return true
          }
        }
        return false
      }

      const hide = (restore = true) => {
        if (tip !== null) tip.style.display = 'none'
        if (restore && current !== null) {
          const text = current.getAttribute('data-cfui-tip')
          if (text !== null) {
            current.setAttribute('title', text)
            current.removeAttribute('data-cfui-tip')
          }
          current = null
        }
      }

      const place = (node) => {
        const rect = node.getBoundingClientRect()
        const measured = tip.getBoundingClientRect().width
        const width = measured > 0 ? measured : 240
        const left = Math.max(12, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 12))
        const below = rect.bottom + 8
        const top = below + 64 > window.innerHeight ? Math.max(12, rect.top - 62) : below
        tip.style.left = left + 'px'
        tip.style.top = top + 'px'
      }

      const over = (event) => {
        if (!installed || tip === null) return
        const target = event.target
        const node = target && typeof target.closest === 'function' ? target.closest('[title]') : null
        if (node === null || node === current || !isOwned(node)) return
        hide()
        const text = node.getAttribute('title')
        if (!text) return
        node.setAttribute('data-cfui-tip', text)
        node.removeAttribute('title')
        current = node
        tip.textContent = text
        tip.style.display = 'block'
        place(node)
      }

      const out = (event) => {
        if (current === null) return
        const related = event.relatedTarget
        if (related !== null && current.contains(related)) return
        hide()
      }

      const down = () => hide(false)
      const dismiss = () => hide(false)
      const move = () => {
        if (current === null) return
        const text = current.getAttribute('title')
        if (text === null) return
        current.setAttribute('data-cfui-tip', text)
        current.removeAttribute('title')
        if (tip !== null) {
          tip.textContent = text
          place(current)
        }
      }

      const install = () => {
        if (!doc || !doc.head || !doc.body || installed) return
        installed = true
        style = doc.createElement('style')
        style.setAttribute('data-cfui-hint-style', '')
        style.textContent = HINT_CSS
        doc.head.appendChild(style)
        tip = doc.createElement('div')
        tip.className = 'cfui-hint-tip'
        tip.setAttribute('role', 'tooltip')
        tip.style.display = 'none'
        doc.body.appendChild(tip)
        doc.addEventListener('mouseover', over, true)
        doc.addEventListener('mouseout', out, true)
        doc.addEventListener('mousemove', move, true)
        doc.addEventListener('mousedown', down, true)
        window.addEventListener('scroll', dismiss, true)
        window.addEventListener('resize', dismiss)
      }

      const dispose = () => {
        if (!installed) return
        installed = false
        hide()
        doc.removeEventListener('mouseover', over, true)
        doc.removeEventListener('mouseout', out, true)
        doc.removeEventListener('mousemove', move, true)
        doc.removeEventListener('mousedown', down, true)
        window.removeEventListener('scroll', dismiss, true)
        window.removeEventListener('resize', dismiss)
        if (tip !== null && tip.parentNode !== null) tip.parentNode.removeChild(tip)
        if (style !== null && style.parentNode !== null) style.parentNode.removeChild(style)
        tip = null
        style = null
      }

      return { install, dispose }
    }

    function Module(props) {
      const { id, icon, title, desc, open, enabled, onToggle, onEnabled, children } = props
      const hasBody = children !== void 0 && children !== null
      const expanded = hasBody && open && enabled
      return h('section', { className: 'cfui-mod' + (expanded ? ' is-open' : ''), 'data-module': id },
        h('div', { className: 'cfui-mod-head' },
          h('button', {
            type: 'button',
            className: 'cfui-mod-main',
            'aria-expanded': expanded ? 'true' : 'false',
            onClick: hasBody ? onToggle : undefined,
          },
            h('span', { className: 'cfui-mod-icon', 'aria-hidden': 'true' }, icon),
            h('span', { className: 'cfui-mod-text' },
              h('span', { className: 'cfui-mod-title' }, title),
              desc ? h('span', { className: 'cfui-mod-desc' }, desc) : null,
            ),
          ),
          h('label', {
            className: 'cfui-mod-switch',
            title: title + ' · ' + (enabled ? props.t('module.enabled') : props.t('module.disabled')),
          },
            h('input', {
              type: 'checkbox',
              checked: enabled,
              'aria-label': title + ' · ' + (enabled ? props.t('module.enabled') : props.t('module.disabled')),
              onChange: (event) => onEnabled(event.target.checked),
            }),
            h('span', { className: 'cfui-switch-track', 'aria-hidden': 'true' }),
          ),
          hasBody
            ? h('button', {
              type: 'button',
              className: 'cfui-chev',
              'aria-label': open ? props.t('module.collapse') : props.t('module.expand'),
              title: open ? props.t('module.collapse') : props.t('module.expand'),
              onClick: onToggle,
            }, CHEVRON)
            : null,
        ),
        expanded ? h('div', { className: 'cfui-mod-body' }, children) : null,
      )
    }

    function FeatureRow(props) {
      const state = props.checked ? props.t('module.enabled') : props.t('module.disabled')
      return h('div', { className: 'cfui-feature-row' },
        h('span', { className: 'cfui-feature-name' }, props.title),
        h('label', {
          className: 'cfui-mod-switch cfui-feature-switch',
          title: props.title + ' · ' + state,
        },
          h('input', {
            type: 'checkbox',
            checked: props.checked,
            'aria-label': props.title + ' · ' + state,
            onChange: (event) => props.onChange(event.target.checked),
          }),
          h('span', { className: 'cfui-switch-track', 'aria-hidden': 'true' }),
        ),
      )
    }

    function Changelog(props) {
      const t = props.t
      const [open, setOpen] = React.useState(readOpenMap().log)
      return h('section', { className: 'cfui-log', 'data-open': open ? 'true' : 'false' },
        h('button', {
          type: 'button',
          className: 'cfui-log-toggle',
          'aria-expanded': open ? 'true' : 'false',
          onClick: () => {
            setOpen((value) => {
              const next = !value
              const state = readOpenMap()
              state.log = next
              writeOpenMap(state)
              return next
            })
          },
        },
          h('span', { className: 'cfui-log-title' }, t('changelog')),
          h('span', { className: 'cfui-log-count' }, t('changelog.count', { count: CHANGELOG.length })),
          h('span', { className: 'cfui-log-chev' }, CHEVRON),
        ),
        open ? h('div', { className: 'cfui-log-list' }, CHANGELOG.map((entry) => h('article', {
          key: entry.time,
          className: 'cfui-log-entry',
        },
          h('div', { className: 'cfui-log-entry-head' },
            h('span', { className: 'cfui-log-name' }, entry.title),
          ),
          h('ul', { className: 'cfui-log-items' }, entry.lines.map((line, index) => h('li', { key: index }, line))),
        ))) : null,
      )
    }

    /** Services the merged client needs; the union of the three modules. */
    const inject = [
      'slots',
      'locale',
      'theme',
      'configForms',
      'layout',
      'uiWorkspace',
      'workspaces',
      'sessions',
      'shortcuts',
      'remote',
    ]

    function apply(ctx) {
      const t = ctx.locale.bind(NS)
      const sidebarT = ctx.locale.bind('workbenchSidebar')
      const fontT = ctx.locale.bind('dshFontStudio')

      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'client-front-ui: dictionaries')

      const glassHints = createGlassHints()
      glassHints.install()
      ctx.effect(() => () => glassHints.dispose(), 'client-front-ui: glass hints')

      const railModule = createRailModule(require)
      const sidebarModule = createSidebarModule(require)
      const fontModule = createFontModule(require)
      const turnRail = createTurnRailPolish()
      const composerPolish = createComposerPolish()
      const pickerKit = createPickerKit(require)
      const skillPicker = createSkillPicker(require, pickerKit)
      const mcpPicker = createMcpPicker(require, pickerKit)
      let skillsRemote
      let mcpRemote
      let inventoryRemote
      let mcpStore
      // Optional namespaces: the pickers degrade to an explanatory empty state
      // when their Host service is not mounted, without failing the whole bundle.
      ctx.inject(['remote.skills'], (scope) => { skillsRemote = scope.remote.skills })
      ctx.inject(['remote.mcpManager'], (scope) => {
        mcpRemote = scope.remote.mcpManager
        if (mcpStore) mcpStore.refresh()
      })
      ctx.inject(['remote.pluginInventory'], (scope) => {
        inventoryRemote = scope.remote.pluginInventory
        if (mcpStore) mcpStore.refresh()
      })
      mcpStore = mcpPicker.createMcpStore(ctx, () => mcpRemote, () => inventoryRemote)

      const gates = { rail: [], sidebar: [], composer: [] }
      let gating = false
      const track = (kind) => (slot, callback, dispose) => {
        if (gating) return
        gates[kind].push({ slot, callback, dispose, active: true })
      }

      railModule.apply(ctx, { track: track('rail') })
      sidebarModule.apply(ctx, { track: track('sidebar') })
      fontModule.apply(ctx)
      skillPicker.applySkillPicker(ctx, { track: track('composer') }, () => skillsRemote)
      mcpPicker.applyMcpPicker(ctx, { track: track('composer') }, mcpStore)

      /**
       * Add or remove one module's slot registrations. Both modules keep their
       * registrations here, so a switch turns the feature off without disabling
       * the whole plugin.
       */
      function syncGate(kind, enabled) {
        gating = true
        try {
          for (const registration of gates[kind]) {
            if (enabled && !registration.active) {
              try {
                registration.dispose = ctx.slots.inject(registration.slot, registration.callback)
                registration.active = true
              } catch (error) {
                try {
                  const dispose = registration.callback()
                  registration.dispose = typeof dispose === 'function' ? dispose : () => {}
                  registration.active = true
                } catch (failure) {
                  console.warn('[client-front-ui] could not re-enable the ' + kind + ' module', failure)
                }
              }
            } else if (!enabled && registration.active) {
              try {
                if (typeof registration.dispose === 'function') registration.dispose()
              } catch (error) {
                console.warn('[client-front-ui] could not disable the ' + kind + ' module', error)
              }
              registration.dispose = null
              registration.active = false
            }
          }
        } finally {
          gating = false
        }
      }

      function syncGates() {
        const state = readEnabledSnapshot()
        const otherOn = state.other !== false
        syncGate('rail', otherOn && state.otherRail !== false)
        syncGate('sidebar', state.sidebar !== false)
        turnRail.setEnabled(otherOn && state.otherAnchor !== false)
        composerPolish.setEnabled(otherOn && state.otherComposer !== false)
        syncGate('composer', otherOn && state.otherComposer !== false)
      }

      syncGates()
      ctx.effect(() => subscribeEnabled(syncGates), 'client-front-ui: module switches')
      ctx.effect(() => () => {
        turnRail.dispose()
        composerPolish.dispose()
      }, 'client-front-ui: other UI cleanup')

      const FontPanel = fontModule.createPanel(ctx, fontT)
      const ResetAndDisable = fontModule.createResetAndDisable(ctx, fontT, PACKAGE)
      const SidebarSettings = sidebarModule.FeatureSettings

      function ModuleStack(props) {
        const enabled = props.enabled
        return h(React.Fragment, null,
          h(Module, {
            id: 'font',
            t,
            icon: ICON_FONT,
            title: t('module.font.title'),
            desc: t('module.font.desc'),
            open: props.open.font,
            enabled: enabled.font !== false,
            onToggle: () => props.toggle('font'),
            onEnabled: (value) => setModuleEnabled('font', value),
          }, h(FontPanel, { page: true })),
          h(Module, {
            id: 'sidebar',
            t,
            icon: ICON_SIDEBAR,
            title: t('module.sidebar.title'),
            desc: t('module.sidebar.desc'),
            open: props.open.sidebar,
            enabled: enabled.sidebar !== false,
            onToggle: () => props.toggle('sidebar'),
            onEnabled: (value) => setModuleEnabled('sidebar', value),
          }, h('div', { className: 'cfui-settings' },
            h('div', { className: 'cfui-settings-head' },
              h('span', null, t('settings.feature')),
              h('span', null, t('settings.state')),
            ),
            h(SidebarSettings, { t: sidebarT }),
          )),
          h(Module, {
            id: 'other',
            t,
            icon: ICON_OTHER,
            title: t('module.other.title'),
            open: props.open.other,
            enabled: enabled.other !== false,
            onToggle: () => props.toggle('other'),
            onEnabled: (value) => setModuleEnabled('other', value),
          }, h('div', { className: 'cfui-settings' },
            h('div', { className: 'cfui-settings-head' },
              h('span', null, t('settings.feature')),
              h('span', null, t('settings.state')),
            ),
            h('div', { className: 'cfui-feature-list' },
              h(FeatureRow, {
                t,
                title: t('module.rail.title'),
                checked: enabled.otherRail !== false,
                onChange: (value) => setModuleEnabled('otherRail', value),
              }),
              h(FeatureRow, {
                t,
                title: t('other.anchor.title'),
                checked: enabled.otherAnchor !== false,
                onChange: (value) => setModuleEnabled('otherAnchor', value),
              }),
              h(FeatureRow, {
                t,
                title: t('other.composer.title'),
                checked: enabled.otherComposer !== false,
                onChange: (value) => setModuleEnabled('otherComposer', value),
              }),
            ),
          )),
        )
      }

      function Page() {
        const [open, toggle] = useOpenMap()
        const enabled = useEnabledMap()
        return h('div', { className: 'cfui-page' },
          h('style', { 'data-client-front-ui-page': '' }, CSS),
          h('div', { className: 'cfui-inner' },
            h('header', { className: 'cfui-head' },
              h('div', { className: 'cfui-head-text' },
                h('h1', { className: 'cfui-title' }, t('title')),
                h('p', { className: 'cfui-intro' }, t('intro')),
              ),
              h('div', { className: 'cfui-actions' }, h(ResetAndDisable)),
            ),
            h(ModuleStack, { open, toggle, enabled }),
          ),
        )
      }

      function ConfigView() {
        const [open, toggle] = useOpenMap()
        const enabled = useEnabledMap()
        return h('div', { className: 'cfui-config' },
          h('style', { 'data-client-front-ui-config': '' }, CSS),
          h(ModuleStack, { open, toggle, enabled }),
          h(Changelog, { t }),
        )
      }

      ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL_ID,
        locale: NS,
      }, Page))

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 20,
        label: () => t('panel'),
        locale: NS,
      }, PanelIcon))

      ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
        name: 'plugins.bundle.config',
        key: PACKAGE,
        order: 10,
        locale: NS,
      }, ConfigView))

      // Keep the old font page's "reset fonts and disable" action on the bundle
      // page as well, next to the Host's own switch.
      function DetailReset(props) {
        const subject = props.subject
        if (!subject || subject.kind !== 'bundle' || !subject.pkg || subject.pkg.name !== PACKAGE) return null
        return h(ResetAndDisable)
      }
      ctx.slots.inject('plugins.detail.actions', () => ctx.slots.register({
        name: 'plugins.detail.actions',
        id: 'client-front-ui-reset',
        order: 10,
        locale: NS,
      }, DetailReset))
    }

    return { inject, apply }
  },
})
