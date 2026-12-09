
package com.courier.courier_tracking.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.courier.courier_tracking.entity.PackageEntry;

public interface PackageEntryRepository extends JpaRepository<PackageEntry, Long> {

}
