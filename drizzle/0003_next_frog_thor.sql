CREATE TABLE `votes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`attractionId` varchar(100) NOT NULL DEFAULT '',
	`voteType` enum('up','down') NOT NULL,
	`voterName` varchar(255) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `votes_id` PRIMARY KEY(`id`)
);
