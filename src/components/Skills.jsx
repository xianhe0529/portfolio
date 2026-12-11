export default function Skills() {
    return (
        <section className="profile" id="profile">
            <div className="inner">
                <div className="section-title">
                    <div className="eyebrow"> My Skill</div>
                    <h2>My Skill</h2>
                    <p>아이디어부터 완성까지, 다양한 디지털 콘텐츠를 제작합니다.</p>
                </div>
            </div>

            <div className="inner profile-list">
                <article className="profile-card">
                    <div className="service-icon"><img alt="" src="/img/ico_01.svg" /></div>
                    <h3>Graphic Design</h3>
                    <p>브랜딩, 포스터 등 시각적인 메시지를 만듭니다.</p>
                </article>
                <article className="profile-card">
                    <div className="service-icon"><img alt="" src="/img/ico_02.svg" /></div>
                    <h3>UI/UX Design</h3>
                    <p>사용자의 흐름을 고려하여 편리한 화면을 설계합니다.</p>
                </article>
                <article className="profile-card">
                    <div className="service-icon"><img alt="" src="/img/ico_03.svg" /></div>
                    <h3>Video Editing</h3>
                    <p>영상과 자막, 움직임을 활용한 콘텐츠를 제작합니다.</p>
                </article>
                <article className="profile-card">
                    <div className="service-icon"><img alt="" src="/img/ico_04.svg" /></div>
                    <h3>Web Publishing</h3>
                    <p>HTML과 CSS로 다양한 화면에 맞는 웹을 구현합니다.</p>
                </article>
            </div>
        </section>
    );
}