package com.homeswaphome.swap.dto.request;

import jakarta.validation.constraints.NotBlank;

public class NlpCriteriaRequestDto {

    @NotBlank(message = "Natural language text cannot be empty")
    private String text;

    public NlpCriteriaRequestDto() {
    }

    public NlpCriteriaRequestDto(String text) {
        this.text = text;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }
}
