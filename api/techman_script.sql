DROP TABLE IF EXISTS `_prisma_migrations`;
CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) NOT NULL,
  `checksum` varchar(64) NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) NOT NULL,
  `logs` text DEFAULT NULL,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `applied_steps_count` int(10) unsigned NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


LOCK TABLES `_prisma_migrations` WRITE;
INSERT INTO `_prisma_migrations` VALUES ('24813034-49fd-4153-be7d-121a61b3ba90','09e77c500fb5aceea783bd5c8096a496a92c5f69c47642ec4d95af895fc154e3','2025-09-24 16:21:42.783','20250924162142_init',NULL,NULL,'2025-09-24 16:21:42.630',1),('57af5d55-4edb-4f6d-a724-5fcb4fe118a1','06893a1e45122e2e55949fc9efeff7447671b91e2bb162685335f85d603699d1','2025-09-24 17:44:50.436','20250924174450_init',NULL,NULL,'2025-09-24 17:44:50.423',1),('818cf448-0ae0-4673-9dd2-ef9d47dea454','7461e0ababfb78aa6d588033ffadb52d74a5eea14fb358e84f8a56de4ba93465','2025-09-24 17:28:24.000','20250924172823_init',NULL,NULL,'2025-09-24 17:28:23.990',1);

UNLOCK TABLES;

DROP TABLE IF EXISTS `comentario`;
CREATE TABLE `comentario` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `comentario` varchar(191) NOT NULL,
  `data_inclusao` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `usuario_id` int(11) NOT NULL,
  `equipamento_id` int(11) NOT NULL,
  `perfil` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `Comentario_perfil_fkey` (`perfil`),
  KEY `Comentario_usuario_id_fkey` (`usuario_id`),
  KEY `Comentario_equipamento_id_fkey` (`equipamento_id`),
  CONSTRAINT `Comentario_equipamento_id_fkey` FOREIGN KEY (`equipamento_id`) REFERENCES `equipamento` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `Comentario_perfil_fkey` FOREIGN KEY (`perfil`) REFERENCES `perfil` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `Comentario_usuario_id_fkey` FOREIGN KEY (`usuario_id`) REFERENCES `usuario` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


LOCK TABLES `comentario` WRITE;

INSERT INTO `comentario` VALUES (1,'Coment?rio do usu?rio 1','2025-09-24 15:45:45.000',1,1,1),(2,'Coment?rio do usu?rio 2','2025-09-24 15:45:45.000',2,2,2),(3,'Coment?rio do usu?rio 3','2025-09-24 15:45:45.000',3,1,4),(4,'Coment?rio do usu?rio 4','2025-09-24 15:45:45.000',4,2,3);

UNLOCK TABLES;

DROP TABLE IF EXISTS `equipamento`;
CREATE TABLE `equipamento` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `descricao` varchar(191) NOT NULL,
  `imagem` varchar(191) NOT NULL,
  `ativo` int(11) NOT NULL,
  `data` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `equipamento` varchar(191) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


LOCK TABLES `equipamento` WRITE;
INSERT INTO `equipamento` VALUES (1,'Descri??o do Equipamento A','',1,'2025-09-24 15:45:30.000','Equipamento A'),(2,'Descri??o do Equipamento B','',0,'2025-09-24 15:45:30.000','Equipamento B');

UNLOCK TABLES;


DROP TABLE IF EXISTS `perfil`;
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `perfil` varchar(50) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

LOCK TABLES `perfil` WRITE;
INSERT INTO `perfil` VALUES (1,'Admin'),(2,'Tecnico'),(3,'Usuario'),(4,'Outro');
UNLOCK TABLES;
DROP TABLE IF EXISTS `usuario`;
CREATE TABLE `usuario` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `senha` varchar(191) NOT NULL,
  `perfil` int(11) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `Usuario_perfil_fkey` (`perfil`),
  CONSTRAINT `Usuario_perfil_fkey` FOREIGN KEY (`perfil`) REFERENCES `perfil` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


LOCK TABLES `usuario` WRITE;
INSERT INTO `usuario` VALUES (1,'111111',1),(2,'212121',2),(3,'414141',4),(4,'313131',3);
UNLOCK TABLES;
