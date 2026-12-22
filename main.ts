import {
	App,
	Notice,
	Plugin,
	PluginSettingTab,
	Setting,
	TFile,
} from "obsidian";
import { buildObsidUrl } from "./link";

interface ObsidLinkSettings {
	action: "copy" | "open";
	showRibbonIcon: boolean;
}

const DEFAULT_SETTINGS: ObsidLinkSettings = {
	action: "copy",
	showRibbonIcon: true,
};

export default class ObsidLinkPlugin extends Plugin {
	settings: ObsidLinkSettings;
	ribbonIconEl: HTMLElement | null = null;

	async onload() {
		await this.loadSettings();

		this.addSettingTab(new ObsidLinkSettingTab(this.app, this));

		this.addCommand({
			id: "copy-link",
			name: "Copy obsid.net link for current note",
			checkCallback: (checking: boolean) => {
				const file = this.app.workspace.getActiveFile();
				if (!file) return false;
				if (!checking) {
					void this.handleLink(file, "copy");
				}
				return true;
			},
		});

		this.addCommand({
			id: "open-link",
			name: "Open current note via obsid.net",
			checkCallback: (checking: boolean) => {
				const file = this.app.workspace.getActiveFile();
				if (!file) return false;
				if (!checking) {
					void this.handleLink(file, "open");
				}
				return true;
			},
		});

		this.updateRibbonIcon();
	}

	onunload() {
		// Obsidian handles ribbon icon cleanup
	}

	updateRibbonIcon() {
		if (this.ribbonIconEl) {
			this.ribbonIconEl.remove();
			this.ribbonIconEl = null;
		}

		if (this.settings.showRibbonIcon) {
			this.ribbonIconEl = this.addRibbonIcon(
				"link",
				"Copy obsid.net link",
				() => {
					const file = this.app.workspace.getActiveFile();
					if (!file) {
						new Notice("No active note open.");
						return;
					}
					void this.handleLink(file, this.settings.action);
				}
			);
			this.updateRibbonTooltip();
		}
	}

	updateRibbonTooltip() {
		// Only the tooltip changes. Obsidian identifies the icon by the title
		// passed to addRibbonIcon, so changing that would reset its position.
		this.ribbonIconEl?.setAttribute(
			"aria-label",
			this.settings.action === "copy"
				? "Copy obsid.net link"
				: "Open note via obsid.net"
		);
	}

	async handleLink(file: TFile, action: "copy" | "open") {
		const url = buildObsidUrl(this.app.vault.getName(), file.path);

		if (action === "copy") {
			try {
				await navigator.clipboard.writeText(url);
			} catch (error) {
				console.error("Failed to copy obsid.net link", error);
				new Notice("Could not copy the obsid.net link.");
				return;
			}
			new Notice("obsid.net link copied to clipboard!");
		} else {
			window.open(url, "_blank");
			new Notice("Opening note via obsid.net…");
		}
	}

	async loadSettings() {
		const saved = (await this.loadData()) as Partial<ObsidLinkSettings> | null;
		this.settings = { ...DEFAULT_SETTINGS, ...saved };
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}

class ObsidLinkSettingTab extends PluginSettingTab {
	plugin: ObsidLinkPlugin;

	constructor(app: App, plugin: ObsidLinkPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName("Ribbon button action")
			.setDesc("What the ribbon icon does when clicked.")
			.addDropdown((drop) =>
				drop
					.addOption("copy", "Copy link to clipboard")
					.addOption("open", "Open note via obsid.net")
					.setValue(this.plugin.settings.action)
					.onChange(async (value: string) => {
						this.plugin.settings.action = value as "copy" | "open";
						await this.plugin.saveSettings();
						this.plugin.updateRibbonTooltip();
					})
			);

		new Setting(containerEl)
			.setName("Show ribbon icon")
			.setDesc("Display the obsid.net link icon in the left sidebar.")
			.addToggle((toggle) =>
				toggle
					.setValue(this.plugin.settings.showRibbonIcon)
					.onChange(async (value) => {
						this.plugin.settings.showRibbonIcon = value;
						await this.plugin.saveSettings();
						this.plugin.updateRibbonIcon();
					})
			);
	}
}
