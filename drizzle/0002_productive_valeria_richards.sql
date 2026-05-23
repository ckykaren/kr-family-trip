ALTER TABLE `custom_attractions` MODIFY COLUMN `description` text;--> statement-breakpoint
ALTER TABLE `custom_attractions` MODIFY COLUMN `tips` text;--> statement-breakpoint
ALTER TABLE `custom_attractions` MODIFY COLUMN `tags` varchar(1000) NOT NULL DEFAULT '[]';--> statement-breakpoint
ALTER TABLE `custom_restaurants` MODIFY COLUMN `note` text;