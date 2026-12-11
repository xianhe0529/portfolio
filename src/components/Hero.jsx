export default function Hero() {
    return (
        <section className="hero" id="about">
            <div className="inner hero-inner">
                <div className="hero-text">
                    <span className="eyebrow">CREATIVE DESIGNER</span>
                    <h1>Designing<br />Meaningful<br /><em>Experiences.</em></h1>
                    <p>아이디어를 시각적으로 표현하고,<br />사람들에게 전달하는 디지털 콘텐츠를 만듭니다.</p>
                    <div className="hero-btns">
                        <a className="btn dark" href="#work">작업물 보기</a>
                        <a className="btn light" href="#contact">연락하기</a>
                    </div>
                </div>
                <div className="hero-category">
                    <a href="#project">UI/UX</a><a href="#project">Graphic Design</a>
                    <a href="#project">Video Editing</a><a href="#project">Web Publishing</a>
                </div>
            </div>
        </section>
    );
}