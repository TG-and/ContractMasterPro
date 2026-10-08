package com.platform.system.service;

import com.platform.system.entity.SysDictData;
import com.platform.system.entity.SysDictType;
import com.platform.system.repository.SysDictDataRepository;
import com.platform.system.repository.SysDictTypeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SysDictService {

    private final SysDictTypeRepository dictTypeRepository;
    private final SysDictDataRepository dictDataRepository;

    // Dict Type CRUD
    public List<SysDictType> getAllDictTypes() {
        return dictTypeRepository.findAll();
    }

    public SysDictType getDictTypeByCode(String code) {
        return dictTypeRepository.findByCode(code).orElse(null);
    }

    public SysDictType saveDictType(SysDictType dictType) {
        return dictTypeRepository.save(dictType);
    }

    public void deleteDictType(Long id) {
        dictTypeRepository.deleteById(id);
    }

    // Dict Data CRUD
    public List<SysDictData> getDictData(Long dictId) {
        return dictDataRepository.findByDictIdOrderBySort(dictId);
    }

    public List<SysDictData> getDictDataByCode(String code) {
        SysDictType dictType = dictTypeRepository.findByCode(code).orElse(null);
        if (dictType == null) return List.of();
        return dictDataRepository.findByDictIdOrderBySort(dictType.getId());
    }

    public SysDictData saveDictData(SysDictData dictData) {
        return dictDataRepository.save(dictData);
    }

    public void deleteDictData(Long id) {
        dictDataRepository.deleteById(id);
    }
}
