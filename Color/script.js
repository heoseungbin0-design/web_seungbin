window.onload = function () {
    // 색상 조합
    let palettes = [
        {
            name: "봄 햇살 파스텔",
            season: "spring",
            seasonLabel: "🌸 봄",
            category: "pastel",
            categoryLabel: "파스텔",
            colors: [
                { name: "연분홍", code: "pink" },
                { name: "살구색", code: "peachpuff" },
                { name: "크림색", code: "cornsilk" },
                { name: "연초록", code: "palegreen" }
            ]
        },
        {
            name: "새싹 비비드",
            season: "spring",
            seasonLabel: "🌸 봄",
            category: "vivid",
            categoryLabel: "비비드",
            colors: [
                { name: "라임색", code: "limegreen" },
                { name: "노란색", code: "gold" },
                { name: "하늘색", code: "skyblue" },
                { name: "흰색", code: "white" }
            ]
        },
        {
            name: "봄 안개 모던",
            season: "spring",
            seasonLabel: "🌸 봄",
            category: "modern",
            categoryLabel: "모던.심플",
            colors: [
                { name: "흐린회색", code: "lightgray" },
                { name: "흰연기색", code: "whitesmoke" },
                { name: "흐린초록", code: "darkseagreen" },
                { name: "진회색", code: "dimgray" }
            ]
        },
        {
            name: "봄 꽃집 레트로",
            season: "spring",
            seasonLabel: "🌸 봄",
            category: "retro",
            categoryLabel: "레트로",
            colors: [
                { name: "장미갈색", code: "rosybrown" },
                { name: "카키색", code: "darkkhaki" },
                { name: "연노랑", code: "lightgoldenrodyellow" },
                { name: "적갈색", code: "sienna" }
            ]
        },
        {
            name: "여름 바다 모던",
            season: "summer",
            seasonLabel: "🌊 여름",
            category: "modern",
            categoryLabel: "모던.심플",
            colors: [
                { name: "청록색", code: "darkturquoise" },
                { name: "연하늘", code: "lightskyblue" },
                { name: "모래색", code: "wheat" },
                { name: "남색", code: "navy" }
            ]
        },
        {
            name: "트로피컬 여름",
            season: "summer",
            seasonLabel: "🌊 여름",
            category: "vivid",
            categoryLabel: "비비드",
            colors: [
                { name: "산호색", code: "coral" },
                { name: "청록색", code: "turquoise" },
                { name: "노란색", code: "yellow" },
                { name: "상아색", code: "ivory" }
            ]
        },
        {
            name: "여름 수영장 레트로",
            season: "summer",
            seasonLabel: "🌊 여름",
            category: "retro",
            categoryLabel: "레트로",
            colors: [
                { name: "흐린청록", code: "cadetblue" },
                { name: "연살구", code: "lightsalmon" },
                { name: "모래노랑", code: "khaki" },
                { name: "짙은청록", code: "teal" }
            ]
        },
        {
            name: "가을 단풍 레트로",
            season: "autumn",
            seasonLabel: "🍁 가을",
            category: "retro",
            categoryLabel: "레트로",
            colors: [
                { name: "벽돌색", code: "firebrick" },
                { name: "황토색", code: "peru" },
                { name: "올리브색", code: "olive" },
                { name: "연갈색", code: "tan" }
            ]
        },
        {
            name: "가을 낙엽 심플",
            season: "autumn",
            seasonLabel: "🍁 가을",
            category: "modern",
            categoryLabel: "모던.심플",
            colors: [
                { name: "갈색", code: "saddlebrown" },
                { name: "베이지색", code: "beige" },
                { name: "회색", code: "darkgray" },
                { name: "검정색", code: "black" }
            ]
        },
        {
            name: "가을 노을 비비드",
            season: "autumn",
            seasonLabel: "🍁 가을",
            category: "vivid",
            categoryLabel: "비비드",
            colors: [
                { name: "주홍색", code: "orangered" },
                { name: "진주황", code: "darkorange" },
                { name: "금갈색", code: "goldenrod" },
                { name: "밤색", code: "maroon" }
            ]
        },
        {
            name: "가을 코스모스 파스텔",
            season: "autumn",
            seasonLabel: "🍁 가을",
            category: "pastel",
            categoryLabel: "파스텔",
            colors: [
                { name: "엉겅퀴색", code: "thistle" },
                { name: "연한갈색", code: "burlywood" },
                { name: "묵은흰색", code: "oldlace" },
                { name: "장미갈색", code: "rosybrown" }
            ]
        },
        {
            name: "겨울 눈꽃 모던",
            season: "winter",
            seasonLabel: "❄️ 겨울",
            category: "modern",
            categoryLabel: "모던.심플",
            colors: [
                { name: "진파랑", code: "royalblue" },
                { name: "얼음하늘", code: "aliceblue" },
                { name: "은색", code: "silver" },
                { name: "짙은회색", code: "darkslategray" }
            ]
        },
        {
            name: "겨울 야경 비비드",
            season: "winter",
            seasonLabel: "❄️ 겨울",
            category: "vivid",
            categoryLabel: "비비드",
            colors: [
                { name: "한밤파랑", code: "midnightblue" },
                { name: "진홍색", code: "crimson" },
                { name: "밝은하늘", code: "deepskyblue" },
                { name: "눈색", code: "snow" }
            ]
        },
        {
            name: "겨울 벽난로 레트로",
            season: "winter",
            seasonLabel: "❄️ 겨울",
            category: "retro",
            categoryLabel: "레트로",
            colors: [
                { name: "진빨강", code: "darkred" },
                { name: "짙은올리브", code: "darkolivegreen" },
                { name: "앤틱화이트", code: "antiquewhite" },
                { name: "진회색", code: "dimgray" }
            ]
        },
        {
            name: "겨울 오로라 파스텔",
            season: "winter",
            seasonLabel: "❄️ 겨울",
            category: "pastel",
            categoryLabel: "파스텔",
            colors: [
                { name: "연보라", code: "lavender" },
                { name: "민트색", code: "paleturquoise" },
                { name: "연분홍", code: "mistyrose" },
                { name: "연회색", code: "gainsboro" }
            ]
        }
    ];


    // 문서 객체
    let cardContainer = document.querySelector("#card-container");
    let currentSection = document.querySelector("#current-section");
    let paletteCount = document.querySelector("#palette-count");
    let previewBox = document.querySelector("#preview-box");
    let rotateBtn = document.querySelector("#rotate-btn");
    let seasonBtns = document.querySelectorAll("button[data-season]");
    let categoryBtns = document.querySelectorAll("button[data-category]");
    let previewTitle = document.querySelector("#preview-title");
    let clearBtn = document.querySelector("#clear-btn");
    let totalInfo = document.querySelector("#total-info");
    let outfitSuggest = document.querySelector("#outfit-suggest");
    let outfitSlots = document.querySelectorAll(".outfit-slot");
    let topLabel = document.querySelector("#top-label");
    let bottomLabel = document.querySelector("#bottom-label");
    let outfitReset = document.querySelector("#outfit-reset");


    // 상태 변수
    let selectedSeason = "all";
    let selectedCategory = "all";
    let previewColors = [];
    let previewName = "";
    let selectedPart = "top";
    let topColor = null;
    let bottomColor = null;
    let shoesColor = null;


    // 코디 화면
    function renderOutfit() {
        let topCode = "lightgray";
        let bottomCode = "silver";
        let t = "-";
        let b = "-";

        if (topColor != null) {
            topCode = topColor.code;
            t = topColor.name;
        }
        if (bottomColor != null) {
            bottomCode = bottomColor.code;
            b = bottomColor.name;
        }

        let tops = document.querySelectorAll(".part-top");
        for (let i = 0; i < tops.length; i++) {
            tops[i].style.backgroundColor = topCode;
        }

        let bottoms = document.querySelectorAll(".part-bottom");
        for (let i = 0; i < bottoms.length; i++) {
            bottoms[i].style.backgroundColor = bottomCode;
        }

        topLabel.textContent = "상의: " + t;
        bottomLabel.textContent = "하의: " + b;
    }

    // 추천 조합
    function renderSuggest() {
        if (previewColors.length == 0) {
            outfitSuggest.innerHTML = "";
        } else {
            let html = "";
            for (let i = 0; i < previewColors.length; i++) {
                let next = i + 1;
                if (next >= previewColors.length) {
                    next = 0;
                }

                let c1 = previewColors[i];
                let c2 = previewColors[next];

                html += '<div class="suggest-row" data-top="' + i + '" data-bottom="' + next + '">';
                html += '<span class="suggest-chip" style="background-color: ' + c1.code + ';"></span>';
                html += '<span class="suggest-chip" style="background-color: ' + c2.code + ';"></span>';
                html += '<span class="suggest-text">상의 ' + c1.name + " · 하의 " + c2.name + "</span>";
                html += "</div>";
            }
            outfitSuggest.innerHTML = html;

            let rows = document.querySelectorAll(".suggest-row");
            for (let i = 0; i < rows.length; i++) {
                rows[i].addEventListener("click", function () {
                    let a = rows[i].getAttribute("data-top");
                    let b = rows[i].getAttribute("data-bottom");
                    topColor = previewColors[a];
                    bottomColor = previewColors[b];
                    renderOutfit();
                });
            }
        }
    }

    // 미리보기 화면
    function renderPreview() {
        if (previewColors.length == 0) {
            previewTitle.textContent = "색상 미리보기";
            previewBox.innerHTML = "<p>마음에 드는 색상을 골라보세요. <br>색상을 확인할 수 있어요.</p>";

        } else {
            previewTitle.textContent = "색상 미리보기";
            let html = "";
            html += '<div class="preview-bars">';
            for (let i = 0; i < previewColors.length; i++) {
                html += '<div class="preview-bar" style="background-color: ' + previewColors[i].code + ';"></div>';
            }
            html += "</div>";

            html += '<div class="preview-name">' + previewName + "</div>";
            html += '<div class="color-detail-list">';
            for (let i = 0; i < previewColors.length; i++) {
                html += '<div class="preview-color-row">';
                html += '<span class="preview-swatch" style="background-color: ' + previewColors[i].code + ';"></span>';
                html += '<span class="preview-color-name">' + (i + 1) + ". " + previewColors[i].name + "</span>";
                html += '<span class="preview-color-code">' + previewColors[i].code + "</span>";
                html += "</div>";
            }
            html += "</div>";

            previewBox.innerHTML = html;

            let bars = document.querySelectorAll(".preview-bar");
            for (let i = 0; i < bars.length; i++) {
                bars[i].addEventListener("click", function () {
                    if (selectedPart == "top") {
                        topColor = previewColors[i];
                    } else if (selectedPart == "bottom") {
                        bottomColor = previewColors[i];
                    } else {
                        shoesColor = previewColors[i];
                    }
                    renderOutfit();
                });
            }
        }
        renderSuggest();
        renderOutfit();


    }

    // 카드
    function renderCards() {
        let filtered = [];
        for (let i = 0; i < palettes.length; i++) {
            let p = palettes[i];
            let seasonOk = false;
            let categoryOk = false;

            if (selectedSeason == "all") {
                seasonOk = true;
            } else if (p.season == selectedSeason) {
                seasonOk = true;
            }

            if (selectedCategory == "all") {
                categoryOk = true;
            } else if (p.category == selectedCategory) {
                categoryOk = true;
            }

            if (seasonOk && categoryOk) {
                filtered[filtered.length] = p;
            }
        }

        paletteCount.textContent = "총 " + filtered.length + "개 조합";

        let seasonText = "";
        let categoryText = "";

        for (let i = 0; i < palettes.length; i++) {
            if (palettes[i].season == selectedSeason) {
                seasonText = palettes[i].seasonLabel;

            }
            if (palettes[i].category == selectedCategory) {
                categoryText = palettes[i].categoryLabel;
            }
        }

        // 제목 
        if (selectedSeason == "all") {
            if (selectedCategory == "all") {
                currentSection.textContent = "전체 시즌 색상";
            } else {
                currentSection.textContent = categoryText + " 색상";
            }
        } else {
            if (selectedCategory == "all") {
                currentSection.textContent = seasonText + " 시즌 색상";

            } else {
                currentSection.textContent = seasonText + " . " + categoryText + " 색상";
            }
        }

        if (filtered.length == 0) {
            cardContainer.innerHTML = "<p>조건에 맞는 조합이 없어요.</p>";
        } else {
            let cardHtml = "";
            for (let i = 0; i < filtered.length; i++) {
                let item = filtered[i];
                let cardClass = "palette-card";
                if (previewName == item.name) {
                    cardClass = "palette-card selected";

                }

                cardHtml += '<div class="' + cardClass + '" data-index="' + i + '">';
                cardHtml += '<div class="card-colors">';
                for (let j = 0; j < item.colors.length; j++) {
                    cardHtml += '<div class="card-color-chip" style="background-color: ' + item.colors[j].code + ';"></div>';
                }

                cardHtml += "</div>";
                cardHtml += '<div class="card-info">';
                cardHtml += '<div class="card-title">' + item.name + "</div>";
                cardHtml += '<div class="card-tags">' + item.seasonLabel + " · " + item.categoryLabel + "</div>";
                cardHtml += "</div>";
                cardHtml += "</div>";

            }


            cardContainer.innerHTML = cardHtml;

            let cards = document.querySelectorAll(".palette-card");
            for (let i = 0; i < cards.length; i++) {
                cards[i].addEventListener("click", function () {
                    let chosen = filtered[i];
                    previewName = chosen.name;
                    let copied = [];
                    for (let k = 0; k < chosen.colors.length; k++) {
                        copied[copied.length] = chosen.colors[k];
                    }
                    previewColors = copied;
                    topColor = copied[0];
                    bottomColor = copied[1];
                    shoesColor = copied[2];

                    renderCards();
                    renderPreview();
                });
            }
        }
    }
    // 슬롯 클릭
    let slotStages = document.querySelectorAll(".slot-stage");

    for (let i = 0; i < outfitSlots.length; i++) {
        outfitSlots[i].addEventListener("click", function () {
            selectedPart = outfitSlots[i].getAttribute("data-part");

            for (let j = 0; j < slotStages.length; j++) {
                slotStages[j].setAttribute("class", "slot-stage");
            }

            slotStages[i].setAttribute("class", "slot-stage slot-stage-on");
        });
    }

    // 코디 초기화
    outfitReset.addEventListener("click", function () {
        topColor = null;
        bottomColor = null;
        renderOutfit();
    });

    // 계절 버튼 클릭
    for (let i = 0; i < seasonBtns.length; i++) {
        seasonBtns[i].addEventListener("click", function () {
            let clicked = seasonBtns[i].getAttribute("data-season");

            if (selectedSeason == clicked && clicked != "all") {
                selectedSeason = "all";
            } else {
                selectedSeason = clicked;
            }

            for (let j = 0; j < seasonBtns.length; j++) {
                seasonBtns[j].setAttribute("class", "");
                if (seasonBtns[j].getAttribute("data-season") == selectedSeason) {
                    seasonBtns[j].setAttribute("class", "active");
                }
            }

            renderCards();
        });
    }

    // 버튼 클릭
    for (let i = 0; i < categoryBtns.length; i++) {
        categoryBtns[i].addEventListener("click", function () {
            let clicked = categoryBtns[i].getAttribute("data-category");

            if (selectedCategory == clicked) {
                selectedCategory = "all";
            } else {
                selectedCategory = clicked;
            }

            for (let j = 0; j < categoryBtns.length; j++) {
                categoryBtns[j].setAttribute("class", "filter-btn");
                if (categoryBtns[j].getAttribute("data-category") == selectedCategory) {
                    categoryBtns[j].setAttribute("class", "filter-btn active");
                }
            }

            renderCards();
        });
    }

    // 순서 버튼
    rotateBtn.addEventListener("click", function () {
        if (previewColors.length > 1) {
            let rotated = [];
            for (let i = 1; i < previewColors.length; i++) {
                rotated[rotated.length] = previewColors[i];
            }


            rotated[rotated.length] = previewColors[0];
            previewColors = rotated;


            renderPreview();
        }
    });

    //비우기 버튼
    clearBtn.addEventListener("click", function () {
        previewColors = [];
        previewName = "";
        topColor = null;
        bottomColor = null;
        shoesColor = null;
        renderCards();
        renderPreview();
    });

    
    // 초기화면 출력
    totalInfo.textContent = "총 " + palettes.length + "개의 계절별 색 조합";
    renderCards();
    renderPreview();
};