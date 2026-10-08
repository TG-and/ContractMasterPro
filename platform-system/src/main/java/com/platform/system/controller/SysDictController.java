package com.platform.system.controller;

import com.platform.system.entity.SysDictData;
import com.platform.system.entity.SysDictType;
import com.platform.system.service.SysDictService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dict")
@RequiredArgsConstructor
public class SysDictController {

    private final SysDictService sysDictService;

    // Dict Type endpoints
    @GetMapping("/types")
    public ResponseEntity<List<SysDictType>> getAllDictTypes() {
        return ResponseEntity.ok(sysDictService.getAllDictTypes());
    }

    @GetMapping("/types/{code}")
    public ResponseEntity<SysDictType> getDictType(@PathVariable String code) {
        return ResponseEntity.ok(sysDictService.getDictTypeByCode(code));
    }

    @PostMapping("/types")
    public ResponseEntity<SysDictType> createDictType(@RequestBody SysDictType dictType) {
        return ResponseEntity.ok(sysDictService.saveDictType(dictType));
    }

    @DeleteMapping("/types/{id}")
    public ResponseEntity<Void> deleteDictType(@PathVariable Long id) {
        sysDictService.deleteDictType(id);
        return ResponseEntity.ok().build();
    }

    // Dict Data endpoints
    @GetMapping("/data/{dictId}")
    public ResponseEntity<List<SysDictData>> getDictData(@PathVariable Long dictId) {
        return ResponseEntity.ok(sysDictService.getDictData(dictId));
    }

    @GetMapping("/data/by-code/{code}")
    public ResponseEntity<List<SysDictData>> getDictDataByCode(@PathVariable String code) {
        return ResponseEntity.ok(sysDictService.getDictDataByCode(code));
    }

    @PostMapping("/data")
    public ResponseEntity<SysDictData> createDictData(@RequestBody SysDictData dictData) {
        return ResponseEntity.ok(sysDictService.saveDictData(dictData));
    }

    @DeleteMapping("/data/{id}")
    public ResponseEntity<Void> deleteDictData(@PathVariable Long id) {
        sysDictService.deleteDictData(id);
        return ResponseEntity.ok().build();
    }
}
