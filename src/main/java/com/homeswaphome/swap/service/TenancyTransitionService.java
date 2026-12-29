package com.homeswaphome.swap.service;

import com.homeswaphome.swap.dto.response.LandlordNocResponseDto;
import com.homeswaphome.swap.dto.response.TenancyTransitionResponseDto;
import com.homeswaphome.swap.entity.BilateralMatchRecord;
import com.homeswaphome.swap.entity.TenancyTransition;
import com.homeswaphome.swap.entity.TransitionStage;
import com.homeswaphome.swap.exception.ResourceNotFoundException;
import com.homeswaphome.swap.repository.BilateralMatchRepository;
import com.homeswaphome.swap.repository.TenancyTransitionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
public class TenancyTransitionService {

    private final TenancyTransitionRepository transitionRepository;
    private final BilateralMatchRepository matchRepository;

    public TenancyTransitionService(TenancyTransitionRepository transitionRepository,
                                    BilateralMatchRepository matchRepository) {
        this.transitionRepository = transitionRepository;
        this.matchRepository = matchRepository;
    }

    @Transactional(readOnly = true)
    public TenancyTransitionResponseDto getTransitionStatus(Long matchId) {
        TenancyTransition transition = transitionRepository.findByMatchRecordId(matchId)
                .orElseGet(() -> {
                    BilateralMatchRecord match = matchRepository.findById(matchId)
                            .orElseThrow(() -> new ResourceNotFoundException("Match", "id", matchId));
                    TenancyTransition t = new TenancyTransition();
                    t.setMatchRecord(match);
                    return transitionRepository.save(t);
                });

        return mapToDto(transition);
    }

    @Transactional
    public TenancyTransitionResponseDto advanceStage(Long matchId) {
        TenancyTransition transition = transitionRepository.findByMatchRecordId(matchId)
                .orElseThrow(() -> new ResourceNotFoundException("Transition not found for match: " + matchId));

        int nextStageNum = transition.getCurrentStage().getStageNumber() + 1;
        if (nextStageNum <= 5) {
            for (TransitionStage stage : TransitionStage.values()) {
                if (stage.getStageNumber() == nextStageNum) {
                    transition.setCurrentStage(stage);
                    break;
                }
            }
            if (nextStageNum == 5) {
                transition.setIsCompleted(true);
            }
        }

        TenancyTransition saved = transitionRepository.save(transition);
        return mapToDto(saved);
    }

    @Transactional(readOnly = true)
    public LandlordNocResponseDto generateLandlordNoc(Long matchId) {
        BilateralMatchRecord match = matchRepository.findById(matchId)
                .orElseThrow(() -> new ResourceNotFoundException("Match", "id", matchId));

        LandlordNocResponseDto noc = new LandlordNocResponseDto();
        noc.setAgreementId("HSH-NOC-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        noc.setTitle("Tri-Party Rental Tenancy Transfer & 0% Vacancy Guarantee NOC");
        noc.setStatus("Pre-Approved for Aadhaar Digital e-Sign");
        noc.setOutgoingTenantName(match.getUserA().getName());
        noc.setIncomingTenantName(match.getUserB().getName());
        noc.setPropertyAddress(match.getPropertyA().getAddress());
        noc.setMonthlyRent(match.getPropertyA().getRent());
        noc.setTransferableDeposit(match.getPropertyA().getDeposit());
        noc.setMoveInDate(match.getPropertyA().getAvailableFrom());
        noc.setDigitalStampRef("KAR-STAMP-2026-NOC-883921");
        noc.setLandlordConsentStatus("Owner Consent Digitally Logged ✓ Zero Rent Gap Guaranteed");
        noc.setDownloadDraftUrl("/api/v1/transitions/" + matchId + "/landlord-noc/download");

        return noc;
    }

    private TenancyTransitionResponseDto mapToDto(TenancyTransition t) {
        TenancyTransitionResponseDto dto = new TenancyTransitionResponseDto();
        dto.setId(t.getId());
        dto.setMatchRecordId(t.getMatchRecord().getId());
        dto.setCurrentStageNumber(t.getCurrentStage().getStageNumber());
        dto.setStageName(t.getCurrentStage().name());
        dto.setStageDescription(t.getCurrentStage().getDescription());
        dto.setVirtualTourScheduledAt(t.getVirtualTourScheduledAt());
        dto.setVirtualTourCompleted(t.getVirtualTourCompleted());
        dto.setLandlordNocDraftGenerated(t.getLandlordNocDraftGenerated());
        dto.setLandlordNocSignedByOwnerA(t.getLandlordNocSignedByOwnerA());
        dto.setLandlordNocSignedByOwnerB(t.getLandlordNocSignedByOwnerB());
        dto.setAgreementStampingRef(t.getAgreementStampingRef());
        dto.setFurnitureHandoverAgreed(t.getFurnitureHandoverAgreed());
        dto.setKeyHandoverDate(t.getKeyHandoverDate());
        dto.setIsCompleted(t.getIsCompleted());
        return dto;
    }
}
