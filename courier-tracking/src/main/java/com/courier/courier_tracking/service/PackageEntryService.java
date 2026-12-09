
package com.courier.courier_tracking.service;

import org.springframework.stereotype.Service;

import com.courier.courier_tracking.entity.PackageEntry;
import com.courier.courier_tracking.repository.PackageEntryRepository;

@Service
public class PackageEntryService {

    private final PackageEntryRepository packageEntryRepository;

    public PackageEntryService(PackageEntryRepository packageEntryRepository) {
        this.packageEntryRepository = packageEntryRepository;
    }

    public PackageEntry savePackageEntry(PackageEntry packageEntry) {
        return packageEntryRepository.save(packageEntry);
    }
}
