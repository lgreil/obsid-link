# Changelog

All notable changes to this project will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
This project uses [Semantic Versioning](https://semver.org/).

## [1.0.4] — 2026-12-22

### Fixed
- The ribbon tooltip now matches the configured action
- A failed copy now shows a notice
- Parentheses and other special characters are encoded, so chat apps no longer cut links short
- README: opening a link does send the vault name and note path to obsid.net; the previous privacy claim was wrong

## [1.0.3] — 2026-06-08

### Changed
- Addressed Obsidian community guideline feedback

### Fixed
- The release includes the compiled `main.js`

## [1.0.2] — 2026-06-08

### Changed
- Renamed the plugin to *Microsoft-Compatible Link*

## [1.0.1] — 2026-06-08

### Added
- Credit for obsid.net in the README

## [1.0.0] — Initial release

### Added
- Command: *Copy obsid.net link for current note*
- Command: *Open current note via obsid.net*
- Ribbon icon with configurable action (copy or open)
- Setting to toggle ribbon icon visibility
- Setting to choose ribbon icon action
