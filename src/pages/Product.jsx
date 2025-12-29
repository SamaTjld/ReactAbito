import { useOutletContext, useParams } from "react-router-dom";

export const Product = () => {
  const { products } = useOutletContext();
  const { id } = useParams();
  const findProduct = products.find((p) => p.id === +id);
  return (
    <>
      <section className="content">
        <div className="container">
          {findProduct ? (
            <div className="content-box">
              <div className="content-product">
                <div className="content-product_left">
                  <h2 className="content-product__title">
                    {findProduct.title}
                  </h2>
                  <img
                    src="/img/product.png"
                    alt="scooter"
                    className="content-product__image"
                  />
                  {findProduct.description}
                </div>
                <div className="content-product_right">
                  <h2 className="content-product__price">
                    {findProduct.price}
                  </h2>
                  <button className="btn btn-primary btn-product">
                    Показать телефон
                  </button>
                </div>
              </div>
              <div className="content-side">
                <div className="content-side_title"></div>
                <div className="content-side_list">
                  <div className="content-side_list-item">
                    <img
                      className="content-side_list-item--img"
                      src="/img/info1.svg"
                      alt=""
                    />
                    <h5 className="content-side_list-item--title">Доставка</h5>
                    <p className="content-side_list-item--text">
                      Проверка при получении и возможность бесплатно вернуть
                      товар
                    </p>
                  </div>
                  <div className="content-side_list-item">
                    <img
                      className="content-side_list-item--img"
                      src="/img/info2.svg"
                      alt=""
                    />
                    <h5 className="content-side_list-item--title">Автотека</h5>
                    <p className="content-side_list-item--text">
                      Отчёт с историей авто: пробег, владельцы, сведения о
                      залоге, ДТП и ремонтах
                    </p>
                  </div>
                  <div className="content-side_list-item">
                    <img
                      className="content-side_list-item--img"
                      src="/img/info3.svg"
                      alt=""
                    />
                    <h5 className="content-side_list-item--title">
                      Онлайн-бронирование жилья
                    </h5>
                    <p className="content-side_list-item--text">
                      Посуточная аренда квартир и домов: большой выбор вариантов
                      для поездок по России
                    </p>
                  </div>
                </div>
                <hr />
                <div className="content-side__footer">
                  <p className="content-side__footer-item">
                    © ООО «Абито», 2011–2021
                  </p>
                  <a className="content-side__footer-item" href="/">
                    Политика конфиденциальности
                  </a>
                  <a className="content-side__footer-item" href="/">
                    Обработка данных
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <h2>Error</h2>
          )}
        </div>
      </section>
    </>
  );
};
