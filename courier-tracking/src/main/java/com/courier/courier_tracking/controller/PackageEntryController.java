package com.courier.courier_tracking.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.courier.courier_tracking.entity.PackageEntry;
import com.courier.courier_tracking.repository.PackageEntryRepository;
import com.courier.courier_tracking.repository.ShipmentRepository;
import com.courier.courier_tracking.service.PackageEntryService;

@RestController
@RequestMapping("/packageEntries")
public class PackageEntryController {

    private final PackageEntryService packageEntryService;
    private final PackageEntryRepository packageEntryRepository;
    private final ShipmentRepository shipmentRepository;

    public PackageEntryController(
            PackageEntryService packageEntryService,
            PackageEntryRepository packageEntryRepository,
            ShipmentRepository shipmentRepository) {

        this.packageEntryService = packageEntryService;
        this.packageEntryRepository = packageEntryRepository;
        this.shipmentRepository = shipmentRepository;
    }

    // Create package entry
    @PostMapping
    public PackageEntry createPackageEntry(
            @RequestBody PackageEntry packageEntry) {

        return packageEntryService.savePackageEntry(packageEntry);
    }

    // Get all package entries
    @GetMapping
    public List<PackageEntry> getAllPackageEntries() {
        return packageEntryRepository.findAll();
    }

    // Get package entry by ID
    @GetMapping("/{id}")
    public PackageEntry getPackageEntryById(@PathVariable Long id) {

        return packageEntryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Package Entry not found"));
    }

    // Update package entry by ID
    @PutMapping("/{id}")
    @ResponseStatus(HttpStatus.OK)
    public PackageEntry updatePackageEntry(
            @PathVariable Long id,
            @RequestBody PackageEntry updatedPackageEntry) {

        PackageEntry existingPackageEntry =
                packageEntryRepository.findById(id)
                        .orElseThrow(() -> new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Package Entry not found"));

        existingPackageEntry.setPackageType(
                updatedPackageEntry.getPackageType());

        existingPackageEntry.setFragile(
                updatedPackageEntry.isFragile());

        existingPackageEntry.setDimensions(
                updatedPackageEntry.getDimensions());

        return packageEntryRepository.save(existingPackageEntry);
    }

    // Delete package entry by ID
    @DeleteMapping("/{id}")
    public String deletePackageEntry(@PathVariable Long id) {

        PackageEntry packageEntry = packageEntryRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Package Entry not found"));

        if (shipmentRepository.existsByPackageEntry_Id(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cannot delete this package because it is assigned to a shipment.");
        }

        packageEntryRepository.delete(packageEntry);

        return "Package Entry deleted successfully";
    }
}