package com.filesharing.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.filesharing.backend.model.FileEntity;

public interface FileRepository extends JpaRepository<FileEntity, Long> {
    // additional queries if needed
}
